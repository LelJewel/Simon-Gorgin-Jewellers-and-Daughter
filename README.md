# Simon Gorgin and Daughter Jewellers

The website for Simon Gorgin's handmade and bespoke jewellery. It's plain HTML, CSS and JavaScript with no build step, so it can be hosted free on GitHub Pages.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Shop (filter by rings, necklaces, pendants, earrings, bracelets, cufflinks) | `shop.html` |
| Single product | `product.html?id=…` |
| Basket | `basket.html` |
| Wishlist (heart icon) | `wishlist.html` |
| Bespoke: process + step-by-step consultation form | `bespoke.html` |
| Our Stories: case studies with process photos | `stories.html`, `story.html?id=…` |
| About | `about.html` |
| Repairs & Valuations | `repairs.html` |
| Contact | `contact.html` |

## Everyday editing

- **Phone, email, form and payment settings:** `js/config.js`
- **Products and stories:** `js/data.js`. Each item is a block you can copy and edit, and the file explains every field.
- **Photos:** put them in an `images/` folder and reference them as `"images/my-ring.jpg"`.

> All products in `data.js` are real stock, taken from the inventory sheets. Pieces with `price: null` show "Price on request".
> The photos in `images/` were copied from the old simongorgin.com site, so the new site doesn't depend on it.

## Photo tools (`tools/`)

Windows PowerShell scripts used to prepare product photos. They are not part of the website.

- `crop.ps1`: auto-crops photos so the piece is centred on a square. Use `-Fill 0.55` for the ring standard, a lower number to zoom out, and `-Necklace` for bead and pearl strands on a bust.
- `add-photos.ps1`: crops photos and saves them as `REF.jpg`, `REF-2.jpg` and so on in an `images/` folder.
- `build-preview.ps1` and `router.js`: bundle the site into one page for the private Claude preview.
- `jscheck.ps1`: a quick bracket check for the `js/` files.

Photo naming: `images/<section>/<stock number>.jpg` is the main photo, and `-2`, `-3` and so on are extra views. The photo count for each piece is set in `js/data.js`.

## Putting it live (GitHub Pages)

1. On github.com, open the repository and choose **Add file → Upload files**. Drag in every file and folder from this project, then commit.
2. Go to **Settings → Pages**. Under "Branch" pick `main` and `/ (root)`, then save.
3. A minute later the site is live at `https://leljewel.github.io/Simon-Gorgin-Jewellers-and-Daughter/`. You can point a domain such as simongorgin.com at it from the same settings page.

## Forms (consultation + contact)

Until a form service is connected, submitting a form opens the visitor's email app with their answers filled in, addressed to Simon. To receive submissions directly:

1. Create a free form at [formspree.io](https://formspree.io).
2. Paste its endpoint into `formEndpoint` in `js/config.js`.

To let people choose a time slot themselves, put a Calendly or Cal.com link in `bookingUrl`.

## Payments (Stripe)

Card payments use Stripe Checkout through a small function in `netlify/functions/checkout.js`, so the site must be hosted on Netlify (free plan) rather than GitHub Pages. Netlify publishes from the GitHub repository, so uploads to GitHub still update the site.

1. Create a Stripe account at stripe.com, including your business and bank details.
2. Log in to Netlify with GitHub. Choose to add a new project, import an existing project from GitHub, and pick this repository. Leave the build settings as they are.
3. In Stripe, turn on test mode, go to **Developers → API keys** and copy the secret key (`sk_test_...`). Copy it straight from Stripe into Netlify, and never into a chat, email or file.
4. In Netlify, open the project's **Environment variables**. Add `STRIPE_SECRET_KEY` with that value, mark it as secret, then redeploy.
5. In `js/config.js`, set `checkoutEndpoint: "/.netlify/functions/checkout"` and upload it. Do this only after step 4, because Checkout stops working on GitHub Pages once it is set.
6. Test on the `netlify.app` address with card number 4242 4242 4242 4242, any future date and any CVC.
7. In Stripe, turn on emails to customers for successful payments and emails to yourself for each sale.
8. When it works, swap the key for the live one (`sk_live_...`) and redeploy.

Delivery name, price and countries are at the top of `netlify/functions/checkout.js`.

**Moving the domain:** in Netlify, add simongorgin.com as a custom domain, then at GoDaddy change only the website records (`A` for the bare domain and `CNAME` for `www`) to the values Netlify shows. Leave the nameservers and every `MX` record alone, because they run the simon@simongorgin.com email.

**After each sale:**

- The site refuses a piece that someone is paying for now, or that was paid for through Stripe in the last 14 days. It does not know about eBay or phone sales.
- Set the piece's `stock` to 0 in `js/data.js` and upload it within 14 days, so it shows as Sold. If it is also on eBay, end the eBay listing straight away.
- If a piece sells on eBay, set its `stock` to 0 here straight away.
- Group these changes into one upload where you can. Each upload to GitHub is a Netlify deploy, which uses credits from the monthly allowance.
