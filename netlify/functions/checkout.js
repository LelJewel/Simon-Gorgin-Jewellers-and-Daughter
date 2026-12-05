/*
 * Creates a Stripe Checkout page for the items in the basket.
 *
 * Prices and stock are read from js/data.js here on the server, never from the
 * browser, so nobody can change a price before paying. Update a price in
 * data.js and checkout follows automatically.
 *
 * One-of-a-kind pieces are protected from being sold twice by asking Stripe
 * first: a piece someone else is paying for right now, or that was paid for in
 * the last few days, is refused. No extra accounts or keys are needed.
 *
 * The secret key lives in a Netlify environment variable called
 * STRIPE_SECRET_KEY. Never put it in this file.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// ---------- Delivery settings: change these to suit ----------
const DELIVERY_NAME = "Insured UK delivery";
const DELIVERY_PRICE_PENCE = 0; // e.g. 950 for £9.50
const DELIVERY_COUNTRIES = ["GB"]; // add more, e.g. "IE", "US"
// ------------------------------------------------------------

const HOLD_MINUTES = 31; // how long a piece is held while someone pays (Stripe's minimum is 30)
const SOLD_LOOKBACK_DAYS = 14; // set stock to 0 in data.js within this many days of a sale

const STRIPE = "https://api.stripe.com/v1/checkout/sessions";

async function loadProducts(siteUrl) {
  const candidates = [
    path.resolve(__dirname, "../../js/data.js"),
    path.resolve(process.cwd(), "js/data.js")
  ];
  const file = candidates.find((f) => fs.existsSync(f));
  // A drag-and-drop deploy may not bundle data.js, so fall back to the published copy.
  const code = file ? fs.readFileSync(file, "utf8") : await (await fetch(`${siteUrl}/js/data.js`)).text();
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window.SG_PRODUCTS;
}

const reply = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body)
});

async function stripeRequest(secret, url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded" }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error && data.error.message);
  return data;
}

async function listSessions(secret, query) {
  const sessions = [];
  let after = "";
  for (;;) {
    const page = await stripeRequest(secret, `${STRIPE}?limit=100&${query}${after}`);
    sessions.push(...page.data);
    if (!page.has_more) return sessions;
    after = `&starting_after=${page.data[page.data.length - 1].id}`;
  }
}

const pieceIds = (session) => ((session.metadata && session.metadata.piece_ids) || "").split(",");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return reply(405, { error: "POST only" });
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return reply(500, { error: "Stripe key is not set" });

  let items, holdId;
  try {
    ({ items, holdId } = JSON.parse(event.body || "{}"));
  } catch (e) {
    return reply(400, { error: "Invalid basket" });
  }
  if (!Array.isArray(items) || !items.length) return reply(400, { error: "Basket is empty" });

  const siteUrl = process.env.URL || `https://${event.headers.host}`;
  const products = await loadProducts(siteUrl);
  const form = new URLSearchParams();
  const now = Math.floor(Date.now() / 1000);
  holdId = String(holdId || "").slice(0, 64);

  form.append("mode", "payment");
  form.append("success_url", `${siteUrl}/success.html`);
  form.append("cancel_url", `${siteUrl}/basket.html`);
  form.append("expires_at", String(now + HOLD_MINUTES * 60));
  form.append("custom_text[submit][message]", `By paying you agree to our delivery and returns terms, including your 14-day right to cancel: ${siteUrl}/delivery-returns.html`);
  form.append("phone_number_collection[enabled]", "true");
  DELIVERY_COUNTRIES.forEach((c, i) => form.append(`shipping_address_collection[allowed_countries][${i}]`, c));
  form.append("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  form.append("shipping_options[0][shipping_rate_data][display_name]", DELIVERY_NAME);
  form.append("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(DELIVERY_PRICE_PENCE));
  form.append("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "gbp");

  const refs = [];
  const chosen = [];
  for (let i = 0; i < items.length; i++) {
    const { id, qty } = items[i] || {};
    const p = products.find((x) => x.id === id);
    const quantity = Number(qty);
    if (!p || p.listed === false || p.price == null) return reply(400, { error: `${id} is not available to buy` });
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > p.stock) return reply(400, { error: `${p.name} is no longer available` });

    const line = `line_items[${i}]`;
    form.append(`${line}[quantity]`, String(quantity));
    form.append(`${line}[price_data][currency]`, "gbp");
    form.append(`${line}[price_data][unit_amount]`, String(Math.round(p.price * 100)));
    form.append(`${line}[price_data][product_data][name]`, p.ref ? `${p.name} (${p.ref})` : p.name);
    if (p.images && p.images[0]) form.append(`${line}[price_data][product_data][images][0]`, `${siteUrl}/${p.images[0]}`);
    refs.push(p.ref || p.id);
    chosen.push(p);
  }
  form.append("metadata[stock_numbers]", refs.join(", ").slice(0, 500));
  form.append("metadata[piece_ids]", chosen.map((p) => p.id).join(",").slice(0, 500));
  form.append("metadata[hold_id]", holdId);

  try {
    const since = now - SOLD_LOOKBACK_DAYS * 24 * 60 * 60;
    const [open, paid] = await Promise.all([
      listSessions(secret, "status=open"),
      listSessions(secret, `status=complete&created[gte]=${since}`)
    ]);
    const own = (s) => holdId && s.metadata && s.metadata.hold_id === holdId;
    const isOneOff = (p) => p.stock === 1;

    const sold = chosen.find((p) => isOneOff(p) && paid.some((s) => pieceIds(s).includes(p.id)));
    if (sold) return reply(409, { error: `Sorry, ${sold.name} has just been sold.` });
    const held = chosen.find((p) => isOneOff(p) && open.some((s) => !own(s) && pieceIds(s).includes(p.id)));
    if (held) return reply(409, { error: `Someone else is paying for ${held.name} right now. It may be available again in about half an hour.` });

    // Someone who went back to the basket replaces their earlier attempt, so they can't pay twice.
    await Promise.all(open.filter(own).map((s) => stripeRequest(secret, `${STRIPE}/${s.id}/expire`, { method: "POST" })));

    const data = await stripeRequest(secret, STRIPE, { method: "POST", body: form.toString() });
    return reply(200, { url: data.url });
  } catch (e) {
    console.error("Stripe error:", e.message);
    return reply(502, { error: "Could not start payment" });
  }
};
