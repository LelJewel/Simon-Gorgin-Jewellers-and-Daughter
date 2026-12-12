(function () {
  const C = window.SG_CONFIG;
  // Pieces marked listed: false (e.g. bead necklaces still waiting for photos) stay off the site.
  const PRODUCTS = window.SG_PRODUCTS.filter((p) => p.listed !== false);
  const CATS = window.SG_CATEGORIES;
  const STORIES = window.SG_STORIES;
  const STORY_TYPES = window.SG_STORY_TYPES;
  let page = document.body.dataset.page;

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => new Intl.NumberFormat("en-GB", { style: "currency", currency: C.currency, minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  // The single-page preview bundle supplies its own params instead of the address bar.
  const param = (k) => (window.SG_PARAMS || new URLSearchParams(location.search)).get(k);
  const setUrl = (url) => { if (!window.SG_PREVIEW) history.replaceState(null, "", url); };
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const catLabel = (id) => (CATS.find((c) => c.id === id) || {}).label || id;
  // A piece can show its own price wording (priceText, and a shorter cardPrice for the shop grid).
  const priceLabel = (p, card) => (p.stock <= 0 ? "Sold" : (card && p.cardPrice) || p.priceText || (p.price == null ? "Price on request" : money(p.price)));
  const typeLabel = (id) => (STORY_TYPES.find((t) => t.id === id) || {}).label || id;

  const ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.5 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.5 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
  };

  const imgOrPlaceholder = (src, alt) =>
    src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<div class="placeholder caps">Photo<br>coming soon</div>`;

  /* ---------- storage (basket + wishlist live in this browser) ---------- */
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} updateBadges(); }
  };
  const cart = {
    items: () => store.get("sg-cart").filter((l) => byId(l.id) && byId(l.id).price != null),
    count: () => cart.items().reduce((n, l) => n + l.qty, 0),
    qtyOf: (id) => (cart.items().find((l) => l.id === id) || {}).qty || 0,
    add(id) {
      const p = byId(id); if (!p || p.price == null) return false;
      const items = cart.items(); const line = items.find((l) => l.id === id);
      if ((line ? line.qty : 0) >= p.stock) return false;
      line ? line.qty++ : items.push({ id, qty: 1 });
      store.set("sg-cart", items); return true;
    },
    setQty(id, qty) {
      const p = byId(id);
      let items = cart.items().map((l) => (l.id === id ? { ...l, qty: Math.max(0, Math.min(qty, p.stock)) } : l));
      store.set("sg-cart", items.filter((l) => l.qty > 0));
    },
    clear: () => store.set("sg-cart", []),
    total: () => cart.items().reduce((t, l) => t + byId(l.id).price * l.qty, 0)
  };
  const wish = {
    ids: () => store.get("sg-wish").filter((id) => byId(id)),
    has: (id) => wish.ids().includes(id),
    toggle(id) { const ids = wish.ids(); const i = ids.indexOf(id); i >= 0 ? ids.splice(i, 1) : ids.push(id); store.set("sg-wish", ids); return i < 0; }
  };

  function updateBadges() {
    const w = $("#wish-count"), b = $("#bag-count");
    if (w) w.textContent = wish.ids().length;
    if (b) b.textContent = cart.count();
  }

  let toastTimer;
  function toast(html) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---------- header & footer ---------- */
  const NAV = [
    ["shop.html", "Shop", "shop"],
    ["bespoke.html", "Bespoke", "bespoke"],
    ["repairs.html", "Repairs & Valuations", "repairs"],
    ["stories.html", "Our Stories", "stories"],
    ["about.html", "About", "about"],
    ["contact.html", "Contact", "contact"]
  ];
  // Styles for the feature panel and the repairs page, kept here so style.css needs no change.
  // Colours come from the site itself (text colour and --line), so the panel follows the main palette.
  const EXTRA_CSS = `
    .feature-panel{background:color-mix(in srgb,currentColor 4%,transparent);border:1px solid var(--line);padding:40px 36px;margin:36px 0 8px;text-align:left}
    .feature-panel .feature-title{letter-spacing:.28em;text-align:center;margin:0 0 26px;font-size:15px}
    .feature-panel ol{margin:0 auto;padding-left:1.4em;max-width:620px;line-height:1.7;font-size:17px;font-weight:300}
    .feature-panel li{margin:0 0 10px;padding-left:6px}
    .feature-panel li::marker{font-size:.85em;opacity:.55}
    .feature-note{border-top:1px solid var(--line);margin:28px auto 0;padding-top:24px;max-width:620px;text-align:center}
    .feature-note strong{display:block;letter-spacing:.22em;font-size:18px;font-weight:400;margin-bottom:8px}
    .feature-note p{margin:0;font-size:16px}
    .repairs-cta{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:28px 0 8px}
    .feature-panel.repairs-panel p{max-width:640px;margin:0 auto 16px;line-height:1.7;font-size:17px;font-weight:300}
    .feature-panel a:not(.btn){color:inherit}
    .repairs-cta .btn{text-decoration:none}
    .repairs-cta .btn-light{background:transparent;border:1px solid currentColor;color:inherit}
    .cat-intro--split{max-width:none;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:48px;align-items:start}
    .cat-intro--split .feature-panel{margin:0;padding:32px 30px}
    .cat-intro--split .feature-panel ol{font-size:16px}
    @media (max-width:900px){.cat-intro--split{grid-template-columns:1fr;gap:8px}.cat-intro--split .feature-panel{margin-top:16px}}
    @media (max-width:600px){.feature-panel{padding:30px 20px}}`;

  function renderChrome() {
    document.head.insertAdjacentHTML("beforeend", `<style>${EXTRA_CSS}</style>`);
    const navLinks = NAV.map(([href, label, key]) =>
      `<a href="${href}" class="caps"${page === key || (key === "shop" && page === "product") || (key === "stories" && page === "story") ? ' aria-current="page"' : ""}>${label}</a>`).join("");

    document.body.insertAdjacentHTML("afterbegin", `
      <a href="#main" class="caps" style="position:absolute;left:-9999px" onfocus="this.style.left='8px'" onblur="this.style.left='-9999px'">Skip to content</a>
      <header class="site-header">
        <div class="header-bar">
          <button class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false">${ICON.menu}</button>
          <a href="index.html" class="logo"><span class="logo-name">${esc(C.businessName).toUpperCase()}</span><span class="logo-sub">${esc(C.tagline)}</span></a>
          <div class="header-right">
            <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">${ICON.heart}<span class="badge" id="wish-count">0</span></a>
            <a href="basket.html" class="icon-btn" aria-label="Basket">${ICON.bag}<span class="badge" id="bag-count">0</span></a>
          </div>
        </div>
        <nav class="main-nav" aria-label="Main">${navLinks}</nav>
      </header>
      <div class="menu-panel" role="dialog" aria-label="Menu">
        <button class="icon-btn menu-close" aria-label="Close menu">${ICON.close}</button>
        <nav>${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}<a href="bespoke.html#consultation">Book a consultation</a></nav>
        <div class="contact-lines"><a href="tel:${C.phoneIntl}">${esc(C.phone)}</a><br><a href="mailto:${C.email}">${esc(C.email)}</a>${C.instagram ? `<br><a href="${esc(C.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}</div>
      </div>`);

    const showCta = !["bespoke", "contact", "basket", "repairs", "about", "home"].includes(page);
    document.body.insertAdjacentHTML("beforeend", `
      <footer class="site-footer">
        ${showCta ? `<div class="footer-cta"><p class="caps muted">Have something in mind?</p><h2>Every piece can be made just for you.</h2><a href="bespoke.html#consultation" class="btn">Start a consultation</a></div>` : ""}
        <div class="footer-cols">
          <div><h4 class="caps">Shop</h4>${CATS.map((c) => `<a href="shop.html?c=${c.id}">${c.label}</a>`).join("")}</div>
          <div><h4 class="caps">Bespoke</h4><a href="bespoke.html">How it works</a><a href="bespoke.html#consultation">Book a consultation</a><a href="stories.html">Our stories</a><a href="stories.html?t=old-to-new">Old to new</a></div>
          <div><h4 class="caps">About</h4><a href="about.html">Simon's story</a><a href="repairs.html">Repairs &amp; valuations</a><a href="contact.html">Contact</a><a href="wishlist.html">Wishlist</a><a href="delivery-returns.html">Delivery &amp; returns</a><a href="privacy.html">Privacy</a></div>
          <div><h4 class="caps">Talk to us</h4><a href="tel:${C.phoneIntl}">${esc(C.phone)}</a><a href="mailto:${C.email}">${esc(C.email)}</a>${C.instagram ? `<a href="${esc(C.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}</div>
        </div>
        <div class="footer-base"><span>© ${new Date().getFullYear()} ${esc(C.businessName)} ${esc(C.tagline)}</span><span>Handmade in our workshop, England</span></div>
      </footer>`);

    const panel = $(".menu-panel"), toggle = $(".menu-toggle");
    toggle.addEventListener("click", () => { panel.classList.add("open"); toggle.setAttribute("aria-expanded", "true"); $(".menu-close").focus(); });
    $(".menu-close").addEventListener("click", () => { panel.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("open")) $(".menu-close").click(); });
    updateBadges();
  }

  /* ---------- product card ---------- */
  function productCard(p, feature) {
    const sold = p.stock <= 0;
    return `<div class="card${feature ? " feature" : ""}">
      <div class="card-top">
        ${sold ? '<span class="sold-tag caps muted">Sold</span>' : "<span></span>"}
        <button class="heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${ICON.heart}</button>
      </div>
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="card-media" aria-label="${esc(p.name)}">${imgOrPlaceholder(p.images[0], p.name)}</a>
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="card-info" style="text-decoration:none"><span class="card-name">${esc(p.name)}</span><span class="card-price">${priceLabel(p, true)}</span></a>
    </div>`;
  }
  document.addEventListener("click", (e) => {
    const h = e.target.closest("[data-wish]");
    if (!h) return;
    const on = wish.toggle(h.dataset.wish);
    document.querySelectorAll(`[data-wish="${h.dataset.wish}"]`).forEach((b) => b.setAttribute("aria-pressed", on));
    toast(on ? 'Saved to your wishlist <a href="wishlist.html">View</a>' : "Removed from your wishlist");
    if (page === "wishlist") renderWishlist();
  });

  // One block of a section introduction: { h } heading, { p } paragraph, or { panel } feature panel.
  function introBlock(b) {
    if (b.h) return `<h2 class="caps">${esc(b.h)}</h2>`;
    if (b.panel) {
      const x = b.panel;
      return `<div class="feature-panel">
        ${x.title ? `<p class="caps muted feature-title">${esc(x.title)}</p>` : ""}
        <ol>${(x.points || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
        ${x.note ? `<div class="feature-note">${x.badge ? `<strong class="caps">${esc(x.badge)}</strong>` : ""}<p>${esc(x.note)}</p></div>` : ""}
      </div>`;
    }
    return `<p>${esc(b.p)}</p>`;
  }

  /* ---------- pages ---------- */
  function renderHome() {
    const featured = PRODUCTS.filter((p) => p.stock > 0 && p.images.length).slice(0, 6);
    $("#home-products").innerHTML = featured.map((p) => productCard(p)).join("");
    $("#home-stories").innerHTML = STORIES.slice(0, 3).map(storyCard).join("");
  }

  function renderShop() {
    const grid = $("#product-grid"), filters = $("#filters"), countEl = $("#count");
    let current = param("c") || "all";
    const counts = Object.fromEntries(CATS.map((c) => [c.id, PRODUCTS.filter((p) => p.category === c.id).length]));
    const opts = [{ id: "all", label: "All" }, ...CATS];
    filters.innerHTML = opts.map((c) =>
      `<button class="caps" data-cat="${c.id}" aria-pressed="${c.id === current}">${c.label}<sup>${c.id === "all" ? PRODUCTS.length : counts[c.id]}</sup></button>`).join("");

    function draw() {
      const list = PRODUCTS.filter((p) => current === "all" || p.category === current)
        .sort((a, b) => (b.stock > 0) - (a.stock > 0));
      countEl.textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
      // A section can carry a short introduction (e.g. Pearls), shown above its pieces.
      const intro = $("#cat-intro"), cat = CATS.find((c) => c.id === current);
      if (intro) {
        const blocks = (cat && cat.intro) || [];
        // With a panel, the story sits on the left and the panel on the right.
        const panels = blocks.filter((b) => b.panel), text = blocks.filter((b) => !b.panel);
        intro.classList.toggle("cat-intro--split", panels.length > 0);
        intro.innerHTML = panels.length
          ? `<div class="intro-text">${text.map(introBlock).join("")}</div><div class="intro-aside">${panels.map(introBlock).join("")}</div>`
          : blocks.map(introBlock).join("");
        intro.hidden = !blocks.length;
      }
      grid.innerHTML = list.length ? list.map((p) => productCard(p)).join("")
        : `<div class="empty" style="grid-column:1/-1"><p>Nothing in ${esc(catLabel(current))} right now.</p><p class="muted">We can make one for you.</p><a class="btn" href="bespoke.html#consultation">Commission a piece</a></div>`;
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === current));
    }
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      current = b.dataset.cat;
      setUrl(current === "all" ? "shop.html" : `shop.html?c=${current}`);
      draw();
    });
    draw();
  }

  function renderProduct() {
    const p = byId(param("id"));
    const root = $("#product");
    if (!p) { root.innerHTML = `<div class="empty"><p>We couldn't find that piece.</p><a class="btn" href="shop.html">Back to the shop</a></div>`; return; }
    document.title = `${p.name} – ${C.businessName}`;
    const sold = p.stock <= 0;
    const onRequest = !sold && p.price == null;
    root.innerHTML = `
      <div class="product">
        <div class="product-gallery">
          <div class="main" id="main-img">${imgOrPlaceholder(p.images[0], p.name)}</div>
          ${p.images.length > 1 ? `<div class="thumbs">${p.images.map((src, i) => `<button data-src="${esc(src)}" aria-label="Show photo ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join("")}</div>` : ""}
        </div>
        <div class="product-info">
          <a href="shop.html?c=${p.category}" class="caps muted" style="text-decoration:none">${esc(catLabel(p.category))}</a>
          <h1>${esc(p.name)}</h1>
          <div class="product-price">${priceLabel(p)}</div>
          <p>${esc(p.description)}</p>
          <div class="product-actions">
            ${onRequest
              ? `<a class="btn" href="contact.html?about=${encodeURIComponent(p.id)}">Enquire about this ${p.category === "rings" ? "ring" : "piece"}</a>`
              : `<button class="btn" id="add-btn" ${sold ? "disabled" : ""}>${sold ? "Sold" : "Add to basket"}</button>`}
            <button class="heart-lg" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save to wishlist">${ICON.heart}</button>
          </div>
          <p class="muted" id="stock-note" style="font-size:14px;margin-top:10px">${p.stock === 1 ? "One of a kind: there is only this piece." : sold ? "" : `${p.stock} available.`}</p>
          <div id="add-msg"></div>
          <div class="spec">
            <div><span class="caps">Metal</span><span>${esc(p.metal)}</span></div>
            <div><span class="caps">Stones</span><span>${esc(p.stones)}</span></div>
            ${p.size ? `<div><span class="caps">Size</span><span>${esc(p.size)}</span></div>` : ""}
            ${p.weight ? `<div><span class="caps">Weight</span><span>${esc(p.weight)}</span></div>` : ""}
            ${p.ref ? `<div><span class="caps">Ref</span><span>${esc(p.ref)}</span></div>` : ""}
          </div>
          <div class="reassure">
            <span>Handmade in our workshop</span>
            <span>Want it in a different metal, stone or size? <a href="bespoke.html#consultation">Ask Simon</a></span>
            <span>Questions? Call <a href="tel:${C.phoneIntl}">${esc(C.phone)}</a></span>
          </div>
        </div>
      </div>
      <div class="section-bar"><h2 class="section-title">You may also like</h2><a href="shop.html" class="caps">View all</a></div>
      <div class="grid">${PRODUCTS.filter((x) => x.id !== p.id && x.stock > 0).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 6).map((x) => productCard(x)).join("")}</div>`;

    root.querySelectorAll(".thumbs button").forEach((b) => b.addEventListener("click", () => {
      $("#main-img").innerHTML = `<img src="${esc(b.dataset.src)}" alt="${esc(p.name)}">`;
    }));
    const add = $("#add-btn");
    if (!add) return;
    const refresh = () => {
      if (!sold && cart.qtyOf(p.id) >= p.stock) { add.textContent = "In your basket"; add.disabled = true; }
      if (cart.qtyOf(p.id) > 0) $("#add-msg").innerHTML = paymentNotice();
    };
    add.addEventListener("click", () => {
      if (cart.add(p.id)) toast(`Added to your basket <a href="basket.html">View basket</a>`);
      refresh();
    });
    refresh();
  }

  function paymentNotice() {
    if (!C.paymentNotice) return "";
    return `<div class="form-msg"><strong>Before you buy</strong><br>We're updating our payment system at the moment, so please call or email us before purchasing. Simon or Lelah will be happy to talk the piece through with you, answer any questions and make sure it's the right one for you.<br><a href="tel:${C.phoneIntl}">${esc(C.phone)}</a><br><a href="mailto:${C.email}">${esc(C.email)}</a></div>`;
  }

  function renderBasket() {
    const root = $("#basket");
    const items = cart.items();
    if (!items.length) {
      root.innerHTML = `<div class="empty"><p>Your basket is empty.</p><a class="btn" href="shop.html">Browse the shop</a></div>`;
      return;
    }
    root.innerHTML = `
      <div class="basket">
        <div class="basket-items">${items.map((l) => {
          const p = byId(l.id);
          return `<div class="line-item">
            <a href="product.html?id=${p.id}">${imgOrPlaceholder(p.images[0], p.name)}</a>
            <div>
              <h3>${esc(p.name)}</h3>
              <div class="muted" style="font-size:14px">${esc(p.metal)}</div>
              ${p.stock > 1 ? `<div class="qty"><button data-dec="${p.id}" aria-label="Fewer">−</button><span>${l.qty}</span><button data-inc="${p.id}" aria-label="More">+</button></div>` : ""}
              <div style="margin-top:8px"><button class="link-btn" data-remove="${p.id}">Remove</button></div>
            </div>
            <div class="line-price">${money(p.price * l.qty)}</div>
          </div>`;
        }).join("")}</div>
        <aside class="summary">
          <h2 class="caps" style="margin-top:0">Order summary</h2>
          <div class="row"><span>Subtotal</span><span>${money(cart.total())}</span></div>
          <div class="row"><span>Delivery</span><span class="muted">Insured, confirmed at checkout</span></div>
          <div class="row total"><span>Total</span><span>${money(cart.total())}</span></div>
          ${paymentNotice()}
          <button class="btn block" id="checkout" style="margin-top:18px">Checkout</button>
          <p class="muted" style="font-size:14px;margin-top:16px">See our <a href="delivery-returns.html">delivery and returns terms</a>, including your 14-day right to cancel, and <a href="privacy.html">privacy policy</a>.</p>
          <p class="muted" style="font-size:14px;margin-top:16px">Prefer to talk first? Call <a href="tel:${C.phoneIntl}">${esc(C.phone)}</a>.</p>
          <div id="checkout-msg"></div>
        </aside>
      </div>`;
    root.onclick = (e) => {
      const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.remove) { cart.setQty(t.dataset.remove, 0); renderBasket(); }
      if (t.dataset.inc) { cart.setQty(t.dataset.inc, cart.qtyOf(t.dataset.inc) + 1); renderBasket(); }
      if (t.dataset.dec) { cart.setQty(t.dataset.dec, cart.qtyOf(t.dataset.dec) - 1); renderBasket(); }
      if (t.id === "checkout") checkout(t);
    };
  }

  async function checkout(btn) {
    const items = cart.items();
    if (C.checkoutEndpoint) {
      btn.disabled = true; btn.textContent = "Taking you to payment…";
      try {
        let holdId = store.get("sg-hold");
        if (typeof holdId !== "string") { holdId = Date.now().toString(36) + Math.random().toString(36).slice(2); store.set("sg-hold", holdId); }
        const res = await fetch(C.checkoutEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, holdId }) });
        const data = await res.json();
        if (data.url) { location.href = data.url; return; }
        // Reasons a customer can act on (e.g. a piece has just sold) come back with status 400 or 409.
        throw new Error(res.status < 500 ? data.error : "");
      } catch (e) {
        btn.disabled = false; btn.textContent = "Checkout";
        $("#checkout-msg").innerHTML = `<div class="form-msg">${e.message ? `${esc(e.message)} Please remove it from your basket or call ${esc(C.phone)}.` : `Sorry, payment couldn't start. Please try again or call ${esc(C.phone)}.`}</div>`;
      }
      return;
    }
    // No payment provider connected yet: send the order by email instead.
    const lines = items.map((l) => { const p = byId(l.id); return `- ${p.name} x${l.qty}: ${money(p.price * l.qty)}`; }).join("\n");
    const body = `Hello Simon,\n\nI'd like to order:\n${lines}\n\nTotal: ${money(cart.total())}\n\nMy name:\nDelivery address:\nPhone:\n`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Order from the website")}&body=${encodeURIComponent(body)}`;
    $("#checkout-msg").innerHTML = `<div class="form-msg">Your email app should open with your order filled in. Send it and we'll be in touch to arrange payment and insured delivery. Or call <a href="tel:${C.phoneIntl}">${esc(C.phone)}</a>.</div>`;
  }

  function renderWishlist() {
    const ids = wish.ids();
    $("#count").textContent = `${ids.length} saved`;
    $("#wish-grid").innerHTML = ids.length ? ids.map((id) => productCard(byId(id))).join("")
      : `<div class="empty" style="grid-column:1/-1"><p>Tap the heart on any piece to save it here.</p><a class="btn" href="shop.html">Browse the shop</a></div>`;
  }

  function storyCard(s) {
    // Work in progress next to the finished piece, so the transformation is obvious.
    // A story can set `before` to choose the in-progress photo; otherwise the first process photo is used.
    const before = s.before || (s.process[0] && s.process[0].img);
    return `<a class="story-card" href="story.html?id=${encodeURIComponent(s.id)}">
      <div class="pair">
        <figure><div class="media"><img src="${esc(before)}" alt="" loading="lazy"></div><figcaption class="caps muted">${s.type === "old-to-new" ? "Before" : "In the making"}</figcaption></figure>
        <span class="pair-arrow" aria-hidden="true">→</span>
        <figure><div class="media"><img src="${esc(s.cover)}" alt="${esc(s.title)}" loading="lazy"></div><figcaption class="caps muted">Finished</figcaption></figure>
      </div>
      <div class="body"><span class="caps muted">${esc(typeLabel(s.type))}</span><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p>
        <span class="read-more caps">Read the story <span aria-hidden="true">→</span></span></div>
    </a>`;
  }

  function renderStories() {
    const filters = $("#filters"), grid = $("#story-grid");
    let current = param("t") || "all";
    const opts = [{ id: "all", label: "All stories" }, ...STORY_TYPES];
    filters.innerHTML = opts.map((t) => {
      const n = t.id === "all" ? STORIES.length : STORIES.filter((s) => s.type === t.id).length;
      return `<button class="caps" data-cat="${t.id}" aria-pressed="${t.id === current}">${t.label}<sup>${n}</sup></button>`;
    }).join("");
    function draw() {
      const list = STORIES.filter((s) => current === "all" || s.type === current);
      grid.innerHTML = list.length ? list.map(storyCard).join("")
        : `<div class="empty" style="grid-column:1/-1"><p class="muted">Stories coming soon.</p></div>`;
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === current));
    }
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      current = b.dataset.cat;
      setUrl(current === "all" ? "stories.html" : `stories.html?t=${current}`);
      draw();
    });
    draw();
  }

  function renderStory() {
    const i = STORIES.findIndex((s) => s.id === param("id"));
    const s = STORIES[i];
    const root = $("#story");
    if (!s) { root.innerHTML = `<div class="empty"><p>We couldn't find that story.</p><a class="btn" href="stories.html">All stories</a></div>`; return; }
    document.title = `${s.title} – ${C.businessName}`;
    const next = STORIES[(i + 1) % STORIES.length];
    root.innerHTML = `
      <section class="story-hero">
        <div class="media"><img src="${esc(s.cover)}" alt="${esc(s.title)}"></div>
        <div class="copy">
          <a class="caps muted" href="stories.html?t=${s.type}" style="text-decoration:none">${esc(typeLabel(s.type))} · ${s.year}</a>
          <h1>${esc(s.title)}</h1>
          <p class="muted">${esc(s.summary)}</p>
        </div>
      </section>
      <article class="narrow story-body">
        ${s.quote ? `<blockquote class="pull-quote">“${esc(s.quote)}”${s.quoteBy ? `<cite class="caps muted">${esc(s.quoteBy)}</cite>` : ""}</blockquote>` : ""}
        ${s.story.map((para) => `<p>${esc(para)}</p>`).join("")}
      </article>
      <section class="process">
        <div class="section-bar"><h2 class="section-title">From idea to finished piece</h2><span class="caps muted">${s.process.length} stages</span></div>
        <div class="process-track">${s.process.map((st, n) => `
          <figure data-lb="${n}"><div class="media"><img src="${esc(st.img)}" alt="${esc(st.caption)}" loading="lazy"></div>
          <figcaption><b>${String(n + 1).padStart(2, "0")}</b><span>${esc(st.caption)}</span></figcaption></figure>`).join("")}
        </div>
      </section>
      <div class="split">
        <div><p class="caps muted">Next story</p><h2 style="font-weight:300;margin:6px 0 16px">${esc(next.title)}</h2><a class="btn ghost" href="story.html?id=${next.id}">Read</a></div>
        <div><p class="caps muted">Your story next?</p><h2 style="font-weight:300;margin:6px 0 16px">Tell us what you'd like made.</h2><a class="btn" href="bespoke.html#consultation">Start a consultation</a></div>
      </div>
      <div class="lightbox" role="dialog" aria-label="Photo viewer">
        <button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><button class="lb-next" aria-label="Next">›</button>
        <figure><img alt=""><figcaption></figcaption></figure>
      </div>`;

    const lb = $(".lightbox"); let at = 0;
    const show = (n) => { at = (n + s.process.length) % s.process.length; $("img", lb).src = s.process[at].img; $("img", lb).alt = s.process[at].caption; $("figcaption", lb).textContent = `${at + 1} / ${s.process.length} · ${s.process[at].caption}`; };
    root.querySelectorAll("[data-lb]").forEach((f) => f.addEventListener("click", () => { show(+f.dataset.lb); lb.classList.add("open"); $(".lb-close", lb).focus(); }));
    $(".lb-close", lb).onclick = () => lb.classList.remove("open");
    $(".lb-prev", lb).onclick = () => show(at - 1);
    $(".lb-next", lb).onclick = () => show(at + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
  }

  /* ---------- forms (consultation + contact) ---------- */
  async function sendForm(form, subject, msgEl) {
    const data = Object.fromEntries(new FormData(form).entries());
    // Checkbox groups → comma list
    form.querySelectorAll('input[type=checkbox]').forEach((cb) => {
      data[cb.name] = [...form.querySelectorAll(`input[name="${cb.name}"]:checked`)].map((x) => x.value).join(", ");
    });
    if (C.formEndpoint) {
      try {
        const res = await fetch(C.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ _subject: subject, ...data }) });
        if (!res.ok) throw new Error();
        return true;
      } catch (e) {
        msgEl.innerHTML = `<div class="form-msg">Sorry, that didn't send. Please email <a href="mailto:${C.email}">${esc(C.email)}</a> or call ${esc(C.phone)}.</div>`;
        return false;
      }
    }
    const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`).join("\n");
    location.href = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return true;
  }

  function renderBespoke() {
    const form = $("#consult-form");
    const steps = [...form.querySelectorAll(".step")];
    const bar = $(".progress");
    bar.innerHTML = steps.map(() => "<span></span>").join("");
    let at = 0;
    const go = (n) => {
      at = n;
      steps.forEach((s, i) => s.classList.toggle("active", i === at));
      [...bar.children].forEach((s, i) => s.classList.toggle("on", i <= at));
      $("#prev").style.visibility = at === 0 ? "hidden" : "visible";
      $("#next").textContent = at === steps.length - 1 ? "Send request" : "Continue";
    };
    const valid = () => {
      const fields = [...steps[at].querySelectorAll("input,select,textarea")];
      const groups = new Set(fields.filter((f) => f.type === "radio" && f.required).map((f) => f.name));
      for (const g of groups) if (!steps[at].querySelector(`input[name="${g}"]:checked`)) { $("#consult-msg").innerHTML = `<div class="form-msg">Please choose an option to continue.</div>`; return false; }
      for (const f of fields) if (f.type !== "radio" && !f.checkValidity()) { f.reportValidity(); return false; }
      $("#consult-msg").innerHTML = ""; return true;
    };
    $("#prev").onclick = () => go(Math.max(0, at - 1));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!valid()) return;
      if (at < steps.length - 1) { go(at + 1); form.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      const btn = $("#next"); btn.disabled = true;
      const ok = await sendForm(form, "Bespoke consultation request", $("#consult-msg"));
      btn.disabled = false;
      if (ok) {
        form.innerHTML = `<div class="step active"><h2>Thank you.</h2>
          <p class="hint">${C.formEndpoint ? "Your request has been sent." : "Your email app should have opened with your request filled in. Please press send."} Simon or Lelah will be in touch within two working days to arrange your consultation.</p>
          ${C.bookingUrl ? `<a class="btn" href="${esc(C.bookingUrl)}" target="_blank" rel="noopener">Pick a time now</a>` : ""}
          <p style="margin-top:24px">Have photos of old jewellery or ideas? Email them to <a href="mailto:${C.email}">${esc(C.email)}</a>.</p></div>`;
      }
    });
    go(0);
  }

  function renderContact() {
    const form = $("#contact-form");
    // Arriving from an "Enquire" button: say which piece it's about.
    const about = byId(param("about"));
    if (about) {
      $("#c-subject").value = `Enquiry: ${about.name}${about.ref ? ` (${about.ref})` : ""}`;
      $("#c-msg").value = `Hello Simon,\n\nI'm interested in the ${about.name}${about.ref ? `, ref ${about.ref}` : ""}. Could you tell me the price and whether I could see it?\n\n`;
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const ok = await sendForm(form, "Website enquiry", $("#contact-msg"));
      if (ok) $("#contact-msg").innerHTML = `<div class="form-msg">${C.formEndpoint ? "Thank you, your message has been sent." : "Your email app should have opened with your message. Please press send."}</div>`;
      if (ok && C.formEndpoint) form.reset();
    });
  }

  /* ---------- fill in contact details anywhere they're marked ---------- */
  function fillContacts() {
    document.querySelectorAll("[data-phone]").forEach((a) => { a.href = `tel:${C.phoneIntl}`; a.textContent = C.phone; });
    document.querySelectorAll("[data-email]").forEach((a) => { a.href = `mailto:${C.email}`; a.textContent = C.email; });
    document.querySelectorAll("[data-instagram]").forEach((a) => { a.href = C.instagram; a.target = "_blank"; a.rel = "noopener"; a.textContent = C.instagramHandle; });
  }

  function renderPage() {
    fillContacts();
    ({ home: renderHome, shop: renderShop, product: renderProduct, basket: renderBasket, wishlist: renderWishlist,
       stories: renderStories, story: renderStory, bespoke: renderBespoke, contact: renderContact, success: cart.clear }[page] || (() => {}))();
  }
  // Used by the preview bundle to switch pages without reloading.
  window.SG_go = (p) => {
    page = p;
    document.querySelectorAll(".main-nav a").forEach((a) => {
      const key = a.getAttribute("href").replace(".html", "");
      a.toggleAttribute("aria-current", key === p || (key === "shop" && p === "product") || (key === "stories" && p === "story"));
    });
    renderPage();
  };

  renderChrome();
  renderPage();
})();
