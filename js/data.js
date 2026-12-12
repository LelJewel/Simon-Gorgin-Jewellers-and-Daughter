/*
 * PRODUCTS — ready-made pieces for sale.
 *
 * To add a piece, copy one block and change it. Fields:
 *   id        unique, lowercase-with-dashes (used in the page address)
 *   name      shown on the site
 *   category  one of: rings, necklaces, pendants, earrings, bracelets, cufflinks
 *   ref       stock number, shown on the product page and in enquiries (optional)
 *   price     in pounds, number only. Use null for "Price on request":
 *             the piece then shows an "Enquire" button instead of "Add to basket".
 *   stock     how many you have (most pieces are one-of-a-kind: 1). 0 = sold
 *   metal / stones / size / weight   details shown on the product page
 *             (leave weight out if you don't have it)
 *   description             a sentence or two in Simon's words
 *   images    list of photo paths or links; the first is the main photo.
 *             Leave empty [] to show a "photo coming soon" tile.
 *
 * The rings are real stock (from the SG Rings sheet). Everything after them
 * is still a SAMPLE with made-up prices: replace or delete before going live.
 */
const OLD = "images/";

// Ring photos live in images/rings/: SGR001.jpg is the main photo, SGR001-2.jpg etc. are extra views.
const photos = (ref, ...extra) => ["images/rings/" + ref + ".jpg", ...extra.map((n) => `images/rings/${ref}-${n}.jpg`)];
// Pendant photos live in images/pendants/: SGP0001.jpg is the main photo, SGP0001-2.jpg etc. are extra views.
// count = how many photos there are in total (0 = "photo coming soon").
const pendantPhotos = (ref, count) =>
  Array.from({ length: count }, (_, i) => `images/pendants/${ref}${i ? "-" + (i + 1) : ""}.jpg`);

// Photos for a stock number in a folder: REF.jpg is the main photo, REF-2.jpg etc. are extra views.
const photoSet = (folder, ref, count) =>
  Array.from({ length: count }, (_, i) => `images/${folder}/${ref}${i ? "-" + (i + 1) : ""}.jpg`);
const SILVER_CLASP = "Sterling silver clasp, rhodium plated so it won't tarnish";

/*
 * PEARLS (from the Pearls sheet). f-w = freshwater. The three bracelets marked
 * "DON'T LIST" (P0030–P0032) are left out.
 * pearl(stock number, number of photos, name, pearls, size and length, price, description)
 */
const pearl = (ref, count, name, stones, size, price, description, extra = {}) => ({
  id: ref.toLowerCase(), ref, name, category: "pearls", price, stock: 1,
  metal: SILVER_CLASP, stones, size, description, images: photoSet("pearls", ref, count), ...extra
});
const PEARLS = [
  pearl("P0001", 3, "White Rhombus Pearl Necklace", "Freshwater rhombus pearls, white", "13 × 10mm pearls; 17in long", 150,
    "Freshwater pearls grown in a crisp rhombus shape, finished with a silver clasp that matches the shape of the pearls."),
  pearl("P0002", 2, "Baroque 20–25mm Mixed Colour Pearl Necklace", "Free form baroque freshwater pearls, mixed colours, high lustre", "20–25mm pearls; 18.5in long", 995,
    "Free form baroque pearls in a mix of soft natural colours. Every one is different, and all have a high lustre."),
  pearl("P0003", 3, "White Biwa Pearl Necklace", "Freshwater biwa (pirate's teeth) pearls, white", "14mm pearls; 17.5in long", 180,
    "Jagged white biwa pearls that we call pirate's teeth. Textured, fun and very wearable."),
  pearl("P0004", 2, "White Biwa Tombstone Pearl Necklace", "Freshwater biwa tombstone pearls, white and silver", "30–35mm pearls; 18in long", 325,
    "Long, flat biwa tombstone pearls with a silvery white sheen, finished with a clasp that matches their shape."),
  pearl("P0005", 3, "Needle Biwa Pearl Necklace", "Freshwater needle pearls, white", "20–30mm pearls; 17.5in long", 210,
    "Fine white needle pearls fanning out around the neck. Dramatic, with a delicate feel."),
  pearl("P0006", 4, "Coin Pearl Necklace", "Freshwater coin pearls, white and silver, high lustre", "20mm pearls; 17.5in long", 250,
    "Flat, round coin pearls with a high lustre that shifts from white to silver, and a clasp that matches their shape."),
  pearl("P0007", 2, "White Keshi Pearl Necklace, 20–25mm", "Keshi pearls (non-nucleated), white, extremely high lustre", "20–25mm pearls; 17.5in long", 650,
    "Keshi pearls grow without a bead at their centre, so they are solid nacre, which gives them an extraordinary lustre. These are large and exceptional."),
  pearl("P0008", 2, "Pale Pink Pearl Necklace", "Freshwater pearls, pale pink", "13 × 15mm pearls; 17in long", 275,
    "Soft, pale pink freshwater pearls with a star shaped clasp."),
  pearl("P0009", 3, "White Keshi Pearl Necklace, 10mm", "Keshi pearls, white, high lustre", "10mm pearls; 17.5in long", 195,
    "Smaller white keshi pearls with a lovely lustre. Easy to wear every day."),
  pearl("P0010", 3, "Folded Silver Collar with Pearls", "White freshwater pearls", "", 540,
    "A bold, folded sterling silver collar set with white freshwater pearls.", { metal: "925 sterling silver, 77g" }),
  pearl("P0011", 3, "Silver Baroque Pearl Necklace", "Freshwater baroque pearls, silver", "26–39mm pearls; 19in long", 395,
    "Large silver-grey baroque pearls full of character, each one shaped by nature."),
  pearl("P0012", 2, "Silver Drop Pearl Necklace", "Freshwater pear shaped drop pearls, silver, high lustre", "18 × 10mm pearls; 17in long", 190,
    "Pear shaped drop pearls in silvery grey with a high lustre, and a clasp shaped to match."),
  pearl("P0013", 3, "Silver Keshi Pearl Necklace", "Keshi pearls, silver", "16 × 12mm pearls; 16.5in long", 170,
    "Silver-grey keshi pearls finished with a wave clasp."),
  pearl("P0014", 2, "Green Free Form Coin Pearl Necklace", "Freshwater free form coin pearls, green", "18 × 23mm pearls; 17in long", 195,
    "Free form coin pearls in rich olive green and bronze tones."),
  pearl("P0015", 2, "Bronze Green Pearl Necklace, Heart Clasp", "Freshwater pearls, dyed bronze, green and brown", "9mm pearls; 18in long", 90,
    "Round pearls in warm bronze, green and brown tones, finished with a heart clasp."),
  pearl("P0016", 3, "Bronze Green Pearl Necklace, Trigger Clasp", "Freshwater pearls, dyed bronze, green and brown", "9mm pearls; 18in long", 125,
    "Round pearls in warm bronze, green and brown tones, strung on matching silk with a trigger clasp."),
  pearl("P0017", 3, "Green Keshi Shell Pearl Necklace", "Broken shell keshi pearls, green, dyed, high lustre", "7–8mm pearls; 17in long", 145,
    "Little shards of keshi pearl in shimmering green. Textured and full of light."),
  pearl("P0018", 2, "Green Pearl Necklace, 5mm", "Freshwater pearls, green, dyed", "5–5.5mm pearls; 17in long", 105,
    "A fine strand of small green pearls. Delicate and easy to layer."),
  pearl("P0019", 2, "Bronze Pearl Necklace", "Freshwater pearls, bronze, dyed", "6.5–7mm pearls; 17.5in long", 105,
    "Warm bronze pearls finished with a heart clasp."),
  pearl("P0020", 3, "Silver Petrol Pearl Necklace", "Freshwater pearls, silver with a petrol sheen, high lustre", "21–26mm pearls; 18.5in long", 175,
    "Large pearls with a petrol sheen of blues, greens and pinks over silver, and a clasp in a similar shape."),
  pearl("P0021", 2, "Peacock Baroque Pearl Necklace", "Freshwater peacock pearls, high lustre", "19–21mm pearls; 17.5in long", 185,
    "Peacock pearls in deep greens, purples and blues with a high lustre, finished with a wave clasp."),
  pearl("P0022", 2, "Peacock Biwa Pirate's Teeth Pearl Necklace", "Freshwater peacock biwa (pirate's teeth) pearls", "22mm pearls; 16in long", 210,
    "Peacock coloured biwa pearls, known as pirate's teeth, clustered into a bold, textured necklace with a wave clasp."),
  pearl("P0023", 3, "Peacock Biwa Splinter Pearl Necklace", "Freshwater biwa splinter pearls, peacock, dyed", "7mm pearls; 16in long", null,
    "Small splinters of peacock biwa pearl with a dark, shimmering finish."),
  pearl("P0024", 3, "Brown Peacock Keshi Baroque Necklace", "Keshi baroque pearls, brown and peacock, dyed, high lustre", "17mm pearls; 18in long", 425,
    "Baroque keshi pearls in chocolate brown with peacock highlights and a high lustre."),
  pearl("P0025", 3, "Brown Baroque Pearl Necklace", "Freshwater baroque pearls, brown, dyed", "7mm pearls; 17in long", null,
    "Small brown baroque pearls with an architectural silver clasp."),
  pearl("P0026", 3, "Round Peacock Pearl Necklace", "Freshwater round peacock pearls, dyed", "11–12mm pearls; 17in long", 265,
    "A classic strand of round pearls in dark peacock tones."),
  pearl("P0027", 3, "Round Green Peacock Pearl Necklace", "Freshwater round green peacock pearls", "9.5–10mm pearls; 17in long", 185,
    "Round pearls with a green peacock sheen, finished with a matching round clasp."),
  pearl("P0028", 3, "Top Drilled Peacock Keshi Pearl Necklace", "Keshi pearls, top drilled, peacock, dyed", "12mm pearls; 17in long", null,
    "Keshi pearls drilled at the top so they hang and overlap like petals, in dark peacock colours."),
  pearl("P0029", 3, "Peacock Keshi Pearl Necklace", "Keshi pearls, peacock, dyed, high lustre", "16–17mm pearls; 18.5in long", 160,
    "Peacock coloured keshi pearls with a high lustre and plenty of colour play.")
];

/*
 * SEMI-PRECIOUS BEADS (from the Semi precious beads sheet).
 * bead(stock number, number of photos, name, stones, size and length, price, description)
 * A bead necklace only appears in the shop once it has at least one photo:
 * add the photos to images/beads/ and change its photo count from 0.
 * Rows with no description in the sheet (SP0030–SP0032, SP0067–SP0070) are left out.
 */
const bead = (ref, count, name, stones, size, price, description, extra = {}) => ({
  id: ref.toLowerCase(), ref, name, category: "beads", price, stock: 1,
  metal: SILVER_CLASP, stones, size, description, images: photoSet("beads", ref, count), listed: count > 0, ...extra
});
const SILK = "strung on matching silk thread";
const BEADS = [
  bead("SP0001", 3, "Aquamarine Bead Necklace, 9–13mm", "Gem quality blue aquamarine, 440ct", "9–13mm; 18.5in long", 850,
    "Gem quality blue aquamarine beads, 440 carats in all."),
  bead("SP0002", 3, "Aquamarine Rondelle Necklace", "Aquamarine rondelles, 95ct, many of gem quality", "6mm; 17.5in long", 350,
    "Faceted aquamarine rondelles in soft sea blues, many of them gem quality."),
  bead("SP0003", 3, "Faceted Aquamarine Crystal Necklace", "Faceted rough aquamarine crystals, 220ct, many of gem quality", "9–13mm; 18.5in long", 475,
    "Rough aquamarine crystals faceted to catch the light, many of them gem quality."),
  bead("SP0004", 3, "Hexagonal Aquamarine Crystal Necklace", "Polished hexagonal aquamarine crystals with 10mm polished rondelles, 340ct, gem and specimen quality", "10–22mm crystals", 625,
    "Aquamarine grows as six-sided crystals. These are polished but keep their natural shape, separated by polished rondelles."),
  bead("SP0005", 3, "Aquamarine Oval Bead Necklace", "Aquamarine ovals, 590ct", "14–28mm; 19.5in long", 780,
    "Large oval aquamarine beads with excellent, consistent colour."),
  bead("SP0006", 4, "Faceted Strong Blue Aquamarine Bead Necklace", "Faceted oval aquamarines, 340ct, gem and specimen quality", "14–24mm; 19in long", 795,
    "Faceted oval aquamarine beads, full of beautiful colour."),
  bead("SP0007", 4, "Polished Aquamarine Hexagon Crystal Necklace","Polished hexagonal aquamarine crystals, 174g", "11–25mm", 475,
    "Polished hexagonal aquamarine crystals in a range of sizes and colours.", { metal: "925 sterling silver clasp" }),
  bead("SP0008", 4, "Tumbled Aquamarine Bead Necklace", "Rough tumbled aquamarine, deep greeny blue, 175g", "19–27mm", 450,
    "Rough tumbled aquamarine beads in a deep greeny blue."),
  bead("SP0009", 4, "Pale Green Faceted Aquamarine Rondelle Necklace", "Faceted aquamarine rondelles, pale green, some of gem quality", "9–11mm", 495,
    "Faceted aquamarine rondelles in a beautiful pale green, some of them gem quality."),
  bead("SP0010", 4, "Blue Green Faceted Aquamarine Rondelle Necklace", "Faceted aquamarine rondelles, pale blue-green, some of gem quality", "9–10mm", 495,
    "Faceted aquamarine rondelles in soft pale blue-green, some of them gem quality."),
  bead("SP0011", 3, "Lapis Lazuli Faceted Cube Necklace", "AA grade lapis lazuli, cube cut with a facet", "9 × 6mm; 17.5in long", 175,
    `Cube cut lapis lazuli with a single facet, ${SILK}.`),
  bead("SP0012", 6, "Lapis Lazuli Boulder Necklace", "Lapis lazuli, A–AAA grade, highly polished boulder beads", "23–35mm", 650,
    `Highly polished boulder beads of lapis lazuli, graded A to AAA. The calcite and pyrite inclusions make them very beautiful and exceptionally unusual. ${SILK[0].toUpperCase() + SILK.slice(1)}.`),
  bead("SP0013", 3, "Lapis Lazuli Rondelle Necklace, 8mm", "A grade lapis lazuli rondelles", "8mm", 180, `Lapis lazuli rondelles ${SILK}.`),
  bead("SP0014", 0, "Lapis Lazuli Oval Bead Necklace", "Lapis lazuli ovals, A–AAA quality", "18 × 13mm; 18.5in long", 275, `Oval lapis lazuli beads graded A to AAA, ${SILK}.`),
  bead("SP0015", 3, "Lapis Lazuli Round Bead Necklace, 6mm", "Lapis lazuli, A–AA+", "6mm; 16in long", 195, `Round lapis lazuli beads ${SILK}.`),
  bead("SP0016", 6, "Lapis Lazuli Freeform Necklace", "Lapis lazuli, A–AAA grade, highly polished freeform beads", "25–40mm", 495,
    `Large, highly polished freeform lapis beads with calcite and pyrite inclusions. Exceptionally unusual, ${SILK}.`),
  bead("SP0017", 3, "Lapis Lazuli Rondelle Necklace, 16in", "A grade lapis lazuli rondelles", "8mm; 16in long", 180, "Lapis lazuli rondelles in a shorter 16in length."),
  bead("SP0018", 4, "Lapis Lazuli Statement Necklace", "Lapis lazuli", "50cm long", 350, "A statement lapis lazuli piece, 50cm long."),
  bead("SP0019", 3, "Lapis Lazuli Round Bead Necklace, 12mm", "AA lapis lazuli", "12mm; 18in long", 495,
    `Round AA lapis lazuli beads, ${SILK}. The best quality lapis in our collection.`),
  bead("SP0020", 4, "Rose Quartz Marquise Necklace", "Rose quartz fish/marquise beads", "40 × 20mm; 18in long", 220, `Soft pink rose quartz in fish or marquise shapes, ${SILK}.`),
  bead("SP0021", 4, "Faceted Rose Quartz Crystal Necklace", "Faceted rose quartz crystal shapes", "19 × 15mm; 18.5in long", 175, `Rose quartz cut into faceted crystal shapes, ${SILK}.`),
  bead("SP0022", 4, "Faceted Labradorite Nugget Necklace", "Labradorite nuggets, faceted to resemble crystals", "9–16mm; 16.5in long", 195,
    `Labradorite nuggets faceted to look like crystals, ${SILK}.`),
  bead("SP0023", 4, "Tiger's Eye Rondelle Necklace", "Tiger's eye chunky rondelles", "16 × 12mm; 18.5in long", 245, `Chunky tiger's eye rondelles in warm golden browns, ${SILK}.`),
  bead("SP0024", 4, "Tiger's Eye Barrel Bead Necklace", "Tiger's eye barrel beads", "18 × 13mm; 18.5in long", 245, `Barrel shaped tiger's eye beads ${SILK}.`),
  bead("SP0025", 3, "Tiger's Eye Disc Necklace", "Tiger's eye flat discs", "15 × 4mm; 18in long", 275, "Flat tiger's eye discs strung on matching thread."),
  bead("SP0026", 4, "Tourmalinated Quartz Marquise Necklace", "Tourmalinated quartz marquise beads", "30 × 15mm; 16.5in long", 265,
    `Clear quartz threaded with black tourmaline needles, cut into marquise beads and ${SILK}.`),
  bead("SP0027", 4, "Mixed Gemstone Crystal Necklace", "Rose quartz, prehnite, amethyst, smoky quartz and citrine crystal shapes", "Average 20 × 15mm; 18.5in long", 295,
    "A cheerful mix of rose quartz, prehnite, amethyst, smoky quartz and citrine, cut as crystals and strung on white silk."),
  bead("SP0028", 6, "Mixed Gemstone Crystal Necklace II", "Rose quartz, prehnite, amethyst, smoky quartz and citrine crystal shapes", "Average 20 × 15mm", 295,
    "A cheerful mix of rose quartz, prehnite, amethyst, smoky quartz and citrine, cut as crystals and strung on white silk."),
  bead("SP0029", 4, "Mixed Gemstone Helix Cut Necklace", "Rose quartz, prehnite, amethyst, smoky quartz and citrine, faceted helix cut", "Average 19 × 12mm", 275,
    "The same mix of stones, faceted in a twisting helix cut and strung on white silk."),
  bead("SP0033", 4, "Chrysoprase Tumble Stone Necklace", "Chrysoprase, over 900ct", "Average 26 × 18mm", 450, "Over 900 carats of apple green chrysoprase tumble stones."),
  bead("SP0034", 5, "Multistone Fish Necklace", "Citrine, rose quartz, amethyst and prehnite", "18.5in long", 275,
    "Fish shaped beads in citrine, rose quartz, amethyst and prehnite, strung on pink silk."),
  bead("SP0035", 4, "Amethyst Round Bead Necklace, 12mm", "AAA amethyst", "12mm; 18in long", 325, `Round AAA amethyst beads ${SILK}.`),
  bead("SP0036", 4, "Ametrine Table Cut Necklace", "Amethyst table cut crystals showing citrine (ametrine)", "23–42mm; 18in long", 375,
    `Table cut amethyst crystals with touches of golden citrine, ${SILK}.`),
  bead("SP0037", 3, "Faceted Amethyst Oval Necklace", "Faceted amethyst ovals", "10mm; 17.5in long", 170, `Faceted amethyst ovals ${SILK}.`),
  bead("SP0038", 3, "Faceted Amethyst Rondelle Necklace", "Faceted amethyst rondelles", "8mm; 18in long", 175, `Faceted amethyst rondelles ${SILK}.`),
  bead("SP0039", 3, "Soft Faceted Amethyst Necklace", "Soft faceted amethyst beads", "13mm; 18in long", 175, `Softly faceted amethyst beads ${SILK}.`),
  bead("SP0040", 4, "Amethyst Table Cut Necklace", "Amethyst table cut crystals showing citrine", "18–28mm; 18in long", 325,
    `Table cut amethyst crystals with touches of citrine, ${SILK}.`),
  bead("SP0041", 6, "Blue Lace Agate Geode Slice Necklace", "Blue lace agate geode slices", "22–45mm; 19in long", 325,
    "Slices of blue lace agate geode in soft banded blues. Cleopatra would have loved them!"),
  bead("SP0042", 4, "Pale Smoky Quartz Oval Necklace", "Pale smoky quartz, irregular polished ovals", "22–28mm; 18.5in long", 360, `Irregular polished ovals of pale smoky quartz, ${SILK}.`),
  bead("SP0043", 4, "Dark Smoky Quartz Polished Bead Necklace, 21mm", "Dark smoky quartz, irregular polished beads", "21mm; 18in long", 340,
    `Irregular polished beads of dark smoky quartz, ${SILK}.`),
  bead("SP0044", 3, "Pale Smoky Quartz Teardrop Necklace", "Pale smoky quartz teardrops", "11mm; 16in long", 165, `Pale smoky quartz teardrops ${SILK}.`),
  bead("SP0045", 3, "Dark Smoky Quartz Teardrop Necklace, 8mm", "Dark smoky quartz teardrops", "8mm; 17in long", 155, `Dark smoky quartz teardrops ${SILK}.`),
  bead("SP0046", 3, "Dark Smoky Quartz Teardrop Necklace, 12mm", "Dark smoky quartz teardrops", "12mm; 18in long", 175, `Dark smoky quartz teardrops ${SILK}.`),
  bead("SP0047", 3, "Pale Smoky Quartz Teardrop Necklace II", "Pale smoky quartz teardrops", "11mm; 16in long", 175, `Pale smoky quartz teardrops ${SILK}.`),
  bead("SP0048", 3, "Smoky Quartz Rondelle Necklace", "Smoky quartz rondelles", "7mm; 17in long", 155, `Smoky quartz rondelles ${SILK}.`),
  bead("SP0049", 3, "Blue Lace Agate Round Bead Necklace", "Blue lace agate", "12mm; 18in long", 285, `Round blue lace agate beads ${SILK}.`),
  bead("SP0050", 3, "Ruby Zoisite Round Bead Necklace, 14mm", "Ruby zoisite", "14mm; 18in long", 325, `Round ruby zoisite beads ${SILK}.`),
  bead("SP0051", 3, "Ruby Zoisite Round Bead Necklace, 12mm", "Ruby zoisite", "12mm; 18in long", 295, `Round ruby zoisite beads ${SILK}.`),
  bead("SP0052", 4, "Faceted Tourmalinated Quartz Crystal Necklace", "Tourmalinated quartz, faceted crystal shapes", "18–20mm; 18.5in long", 325,
    `Tourmalinated quartz cut into faceted crystal shapes, ${SILK}.`),
  bead("SP0053", 4, "Botswana Agate Necklace, 20mm", "Botswana agate, finely banded", "20mm; 17.5in long", 295,
    `Round Botswana agate beads, finely banded with a distinct colour gradation, ${SILK}.`),
  bead("SP0054", 4, "Faceted Tourmalinated Quartz Oval Necklace", "Tourmalinated quartz, faceted ovals", "15–20mm; 17.5in long", 285, `Faceted tourmalinated quartz ovals ${SILK}.`),
  bead("SP0055", 3, "Botswana Agate Necklace, 12mm", "Botswana agate, finely banded", "12mm; 17.5in long", 245,
    `Round Botswana agate beads, finely banded with a distinct colour gradation, ${SILK}.`),
  bead("SP0056", 5, "Ammonite Fossil Necklace, 18.5in", "Ammonite fossils with pearlised centres; smoky quartz spacers", "19–35mm; 18.5in long", 275,
    `Ammonite fossils with pearly centres, spaced with smoky quartz and ${SILK}.`),
  bead("SP0057", 5, "Ammonite Fossil Necklace, 17in", "Ammonite fossils with pearlised centres; smoky quartz spacers", "19–35mm; 17in long", 275,
    `Ammonite fossils with pearly centres, spaced with smoky quartz and ${SILK}.`),
  bead("SP0058", 4, "Graduated Turquoise Disc Necklace", "Turquoise graduated discs", "11–25mm; 21in long", 375, `Graduated turquoise discs ${SILK}.`),
  bead("SP0059", 3, "Arizona Turquoise Disc Necklace", "Arizona turquoise flat discs", "7–22mm", 425, "Flat discs of Arizona turquoise."),
  bead("SP0060", 4, "Graduated Turquoise Teardrop Necklace", "Turquoise graduated teardrops", "13–25mm", 265, `Graduated turquoise teardrops ${SILK}.`),
  bead("SP0061", 4, "Turquoise Oval Bead Necklace", "Turquoise ovals", "Average 19 × 15mm; 16in long", 265, `Oval turquoise beads ${SILK}.`),
  bead("SP0062", 3, "Faceted Beryl Crystal Necklace", "Green, blue and pink beryl, faceted crystal shapes, 900ct", "17–27mm; approx. 19in long", 450,
    `Green, blue and pink beryl cut into faceted crystal shapes, ${SILK}.`),
  bead("SP0063", 4, "Beryl Pebble Necklace", "Green, blue and pink beryl pebbles, 850ct", "19–24mm; 18in long", 450, `Pebble shaped beads of green, blue and pink beryl, ${SILK}.`),
  bead("SP0064", 3, "Giant Amethyst Teardrop Necklace", "Amethyst teardrops", "40 × 18mm; 17in long", 300, `Giant amethyst teardrops ${SILK}.`),
  bead("SP0065", 3, "Faceted Smoky Quartz Nugget Necklace", "Smoky quartz faceted nuggets", "13mm; 18in long", 245, `Faceted smoky quartz nuggets ${SILK}.`),
  bead("SP0066", 3, "Dark Smoky Quartz Polished Bead Necklace, 24mm", "Dark smoky quartz, irregular polished beads", "24mm; 18.5in long", 290,
    `Irregular polished beads of dark smoky quartz, ${SILK}.`)
];

/*
 * EARRINGS (from the SG earrings and Pre-loved earrings sheets).
 * earring(stock number, number of photos, name, metal, stones, size, price, description)
 */
const earring = (category, ref, count, name, metal, stones, size, price, description, extra = {}) => ({
  id: ref.toLowerCase(), ref, name, category, price, stock: 1, metal, stones, size, description,
  images: photoSet("earrings", ref, count), ...extra
});
const EARRINGS = [
  earring("earrings", "SGE001", 2, "Sapphire & Diamond Drop Earrings", "18ct white gold",
    "Intense blue sapphires (2 marquise, 2 square), 1.06ct; brilliant cut diamonds, 0.45ct", "", 4250,
    "Intense blue sapphires, a square above a marquise, each framed in brilliant cut diamonds."),
  earring("earrings", "SGE002", 1, "Dusky Pink Tourmaline Halo Earrings", "18ct white gold",
    "Matched pair of 8mm round dusky pink tourmalines from Minas Gerais, Brazil, 4.65ct; 40 brilliant cut diamonds, 0.42ct", "", 4800,
    "A matched pair of dusky pink tourmalines from Brazil's Minas Gerais region, each in a halo of brilliant cut diamonds."),
  earring("earrings", "SGE003", 1, "Three Claw Diamond Studs", "18ct white gold",
    "Diamonds, 0.30ct, VS clarity, G colour", "", 1100,
    "Bright diamonds in three claw settings that sit very low on the ear."),
  earring("earrings", "SGE004", 1, "Ruby & Diamond Marquise Studs", "18ct white gold",
    "5 × 4mm Chanthaburi rubies, 0.95ct; 28 brilliant cut diamonds, 0.42ct", "", 3600,
    "Fine rubies from Chanthaburi, typically a deep, bright red, in marquise shaped diamond settings."),
  earring("earrings", "SGE005", 3, "Sapphire & Diamond Pear Shape Cluster Studs", "18ct white gold",
    "Sapphires, 0.33ct; brilliant cut diamonds, 0.16ct", "", 1250,
    "Rich blue pear shaped sapphires, each in a halo of brilliant cut diamonds."),
  earring("earrings", "SGE006", 2, "Diamond Studs on a Polished Dish", "18ct white gold",
    "Diamonds, 0.24ct, VS clarity, G–H colour", "", 695,
    "Diamonds in four claw settings on a polished white gold dish."),
  earring("earrings", "SGE007", 3, "Ruby Studs", "18ct yellow gold", "Rubies", "", 750,
    "Rubies set with four claws on a polished gold dish."),
  earring("earrings", "SGE008", 2, "Pink Sapphire & Diamond Slice Drop Earrings", "18ct gold",
    "Round pink sapphires; slices of natural diamond", "", 795,
    "Four stone drops of round pink sapphires and slices of natural diamond. They match our Pink Sapphire & Diamond Slice Necklace."),
  earring("earrings", "SGE009", 4, "Emerald & Diamond Slice Drop Earrings", "18ct yellow gold",
    "Square and pear shaped emeralds; drop shaped slices of natural diamond", "", 795,
    "A square and a pear shaped emerald below a drop of natural diamond slice. They match our Emerald & Diamond Slice Necklace."),
  earring("earrings", "SGE010", 3, "White Gold Diamond Wave Earrings", "18ct white gold (stamped 750)",
    "Brilliant cut diamonds, 0.40ct", "27mm long", 995,
    "Flowing waves of white gold set with brilliant cut diamonds."),
  earring("earrings", "SGE011", 2, "Two Tone Diamond Wave Earrings", "18ct white and yellow gold (stamped 750)",
    "Brilliant cut diamonds, 0.40ct", "27mm long", 1195,
    "The same flowing wave, in white and yellow gold."),
  earring("earrings", "SGE012", 3, "Diamond Huggie Hoops", "18ct white and yellow gold",
    "3 diamonds in each earring", "13mm", 1700,
    "Chunky 13mm huggie hoops in white and yellow gold, each set with three diamonds.", { weight: "6.4g" }),
  earring("earrings", "SGE014", 3, "Tahitian Pearl & Diamond Drop Earrings", "18ct white gold",
    "11mm silver Tahitian pearls; diamonds, 0.30ct", "", null,
    "Silver Tahitian pearls hanging from frosted gold pear drops, joined by a diamond-set bar, with Alpha fittings. Luxury earrings of the finest quality.")
];
const PRELOVED_EARRINGS = [
  earring("preloved-earrings", "PLE001", 3, "Victorian Sapphire & Old Cut Diamond Drop Earrings", "Thought to be 18ct yellow gold",
    "6.2 × 5.2mm sapphires, approx. 2ct combined, fine quality; old cut diamonds, approx. 2ct combined", "", null,
    "Fine sapphires, each ringed by twelve old cut diamonds, hanging from three graduated old cut diamonds."),
  earring("preloved-earrings", "PLE002", 3, "Early 20th Century Three Drop Diamond Earrings", "Thought to be 18ct yellow gold and platinum",
    "Old cut diamonds, approx. 1.45ct in total", "", null,
    "Three old cut diamonds dropping from each earring, in mirror back settings.")
];

/*
 * PRE-LOVED RINGS (from the Pre-loved rings sheet). Rows with no description
 * (PLR0020, PLR0025, PLR0034) are left out.
 * preRing(stock number, number of photos, name, metal, stones, size, weight, price, description)
 */
const preRing = (ref, count, name, metal, stones, size, weight, price, description) => ({
  id: ref.toLowerCase(), ref, name, category: "preloved-rings", price, stock: 1, metal, stones, size, weight, description,
  images: photoSet("preloved", ref, count)
});
const PRELOVED_RINGS = [
  preRing("PLR0001", 3, "18ct Yellow Gold Diamond Bouquet Ring", "18ct yellow gold (marked 750 and 18K, axe head stamp)",
    "1 marquise, 2 tapered baguette and 12 brilliant cut diamonds, approx. 0.42ct", "UK M½", "4.4g", 950,
    "A bouquet of marquise, baguette and brilliant cut diamonds gathered into a spray on a yellow gold band."),
  preRing("PLR0002", 4, "Diamond Bouquet Bombé Ring", "18ct yellow gold (marked 750 and 18K, axe head stamp)",
    "20 brilliant, 2 marquise and 7 baguette cut diamonds, approx. 0.43ct", "UK N", "5g", 1050,
    "An 18ct yellow gold bombé ring, set with brilliant, marquise and baguette diamonds."),
  preRing("PLR0003", 3, "Georgian Mine Cut Diamond Star Set Ring", "Gold and silver (French eagle mark for 18ct gold)",
    "Mine cut diamond, approx. 0.35ct, in a silver star setting", "UK L½", "", 1795,
    "A genuine piece of French history. The mine cut diamond sits in a silver star setting, and is hallmarked with the French eagle."),
  preRing("PLR0004", 3, "1930s Three Stone Diamond Ring", "Thought to be 18ct yellow gold with a platinum head (no hallmark)",
    "3 brilliant cut diamonds, approx. 0.10ct", "UK I½", "2.5g", 395,
    "A pretty three stone ring thought to date from the 1930s–40s, with brilliant cut diamonds in a platinum head."),
  preRing("PLR0005", 3, "Platinum Five Stone Old Cut Diamond Ring", "Platinum (stamped PLAT)",
    "5 high quality old cut diamonds, approx. 0.20ct", "", "2g", 695,
    "Five high quality old cut diamonds in rubover settings with open bezels, decorated with cheniers."),
  preRing("PLR0006", 4, "Gentleman's Edwardian Gypsy Diamond Ring", "18ct yellow gold, hallmarked London 1913–14",
    "Old cut diamond, approx. 0.15ct, high colour and clarity", "UK P", "2.8g", 795,
    "A gentleman's gypsy set ring hallmarked in London in 1913–14, with a bright old cut diamond set into the gold."),
  preRing("PLR0007", 3, "Five Stone Diamond Boat Ring", "18ct gold, hallmarked",
    "Old cut and brilliant cut diamonds, approx. 0.20ct", "UK K", "3.4g", 750,
    "Five diamonds, a mix of old and brilliant cuts, in a carved boat shaped setting."),
  preRing("PLR0008", 2, "1916 Gypsy Set Seven Diamond Ring", "18ct yellow gold, hallmarked 1916",
    "0.17ct of old cut diamonds", "UK P", "2.6g", 650,
    "Seven old cut diamonds gypsy set into a yellow gold band, hallmarked 1916."),
  preRing("PLR0009", 3, "Victorian Five Stone Diamond Ring, 1899", "18ct yellow gold, hallmarked 1899",
    "5 old cut diamonds, approx. 0.40ct", "UK L", "3.4g", 945,
    "A classic Victorian five stone ring, with old cut diamonds in a cut down setting and beautifully carved shoulders."),
  preRing("PLR0010", 2, "Chester Hallmarked Three Stone Diamond Ring, 1900", "18ct yellow gold, Chester hallmark 1900",
    "3 old cut diamonds, approx. 0.15ct", "UK L½", "2.6g", 650,
    "Three old cut diamonds in a yellow gold ring hallmarked in Chester in 1900."),
  preRing("PLR0011", 2, "Chester Hallmarked Five Stone Diamond Ring, 1862", "18ct yellow gold, Chester hallmark 1862",
    "5 diamonds, approx. 0.16ct", "UK N½", "2.4g", 795,
    "Five diamonds in a very pretty carved head. Hallmarked in Chester in 1862, yet it shows hardly any signs of wear."),
  preRing("PLR0012", 3, "Five Stone Old Cut Diamond Ring", "Yellow gold, stamped 18ct",
    "5 old cut diamonds, approx. 0.15ct", "UK N", "3.4g", 550,
    "Five old cut diamonds in a delicate cut down setting."),
  preRing("PLR0013", 3, "Edwardian Five Stone Diamond Ring, 1904", "18ct yellow gold, London hallmark 1904",
    "5 old cut diamonds, approx. 0.20ct", "UK M", "3.7g", 695,
    "Five old cut diamonds in a cut down setting, hallmarked in London in 1904."),
  preRing("PLR0014", 2, "Edwardian Three Stone Diamond Ring", "18ct yellow gold, Birmingham hallmark (c. 1910)",
    "3 old cut diamonds, approx. 0.20ct", "UK Q", "2.6g", 695,
    "Three old cut diamonds in a ring hallmarked in Birmingham and thought to date from around 1910."),
  preRing("PLR0015", 2, "Seven Stone Diamond Cluster Ring", "18ct yellow and white gold, hallmarked",
    "7 brilliant cut diamonds, approx. 0.30ct", "UK N½", "5.5g", 1150,
    "A flower cluster of seven brilliant cut diamonds in white gold on a yellow gold band."),
  preRing("PLR0016", 2, "Old Cut Diamond Daisy Ring", "Thought to be 18ct yellow gold with a platinum head (stamped 18ct)",
    "7 old cut diamonds, approx. 0.20ct", "UK L", "2.7g", 595,
    "A sweet daisy cluster of seven old cut diamonds."),
  preRing("PLR0017", 3, "French Diamond Carved Floral Signet Ring", "18ct gold, French eagle mark",
    "Old cut diamond, approx. 0.15ct", "UK Q", "7.3g", 1650,
    "A substantial French signet ring with an ornate floral motif around an old cut diamond."),
  preRing("PLR0018", 2, "Victorian Heart and Chain Ring", "Stamped 18ct",
    "Star set old cut diamond", "UK M", "3.6g", 695,
    "A heart set with an old cut diamond in a star setting, on a chain link band. Thought to be Victorian."),
  preRing("PLR0019", 2, "Art Deco Diamond Boat Ring", "Thought to be 18ct yellow gold and platinum",
    "Old cut diamonds, approx. 0.15ct", "UK O½", "2g", 695,
    "An Art Deco boat shaped ring set with old cut diamonds."),
  preRing("PLR0021", 2, "Old Cut Diamond Solitaire", "9ct yellow gold, hallmarked",
    "Old cut diamond, approx. 0.60ct", "UK O", "2.2g", 900,
    "An old cut diamond of around 0.60ct in a simple yellow gold solitaire."),
  preRing("PLR0022", 3, "Diamond Ring with Yellow Gold Crosses", "18ct white gold with yellow gold crosses",
    "9 brilliant cut diamonds", "UK M½", "2.8g", 450,
    "A white gold band of nine brilliant cut diamonds with crisp yellow gold crosses."),
  preRing("PLR0023", 3, "Art Deco Diamond Statement Ring", "Thought to be 18ct white gold",
    "23 old cut diamonds, approx. 1.1ct", "", "5.43g", 3500,
    "A true Art Deco statement ring, set with 23 old cut diamonds totalling over a carat."),
  preRing("PLR0024", 3, "Baguette & Brilliant Cut Diamond Full Eternity Ring", "18ct white gold (marked 18k and 750)",
    "56 baguette and 78 brilliant cut diamonds, approx. 2.30ct", "UK K", "4.9g", 1750,
    "Rows of baguette and brilliant cut diamonds all the way round: 134 diamonds in all."),
  preRing("PLR0026", 4, "1930s Platinum Old Cut Diamond Eternity Ring", "Platinum (marked PLAT)",
    "7 old cut diamonds, approx. 0.85ct", "UK N½", "5.3g", 2700,
    "Seven old cut diamonds across a 1930s platinum band, with beautifully engraved sides and back."),
  preRing("PLR0027", 2, "Slim Diamond Full Eternity Ring", "18ct gold (stamped 750)",
    "1.8mm brilliant cut diamonds, 0.31ct", "UK M½", "2.4g", 795,
    "Tiny brilliant cut diamonds all the way round a slim band. Lovely for stacking."),
  preRing("PLR0028", 4, "Scandinavian Amethyst Cocktail Ring", "14ct yellow and white gold (stamped 585)",
    "14mm AAA–AAAA amethyst", "", "Approx. 7.5g without the amethyst", 1150,
    "The star of this show is the amethyst: deep, rich in colour and with an amazing cut, in a mount thought to be Scandinavian."),
  preRing("PLR0029", 2, "Sky Blue Topaz Dress Ring", "18ct yellow gold, Birmingham hallmark 1997",
    "20 × 15mm sky blue topaz, approx. 30ct", "UK L–M", "11.2g", 1195,
    "A big, bright sky blue topaz of around 30 carats. The stone has a flat back, so it sits well on smaller fingers."),
  preRing("PLR0030", 2, "Scandinavian Amethyst Cabochon Ring", "14ct gold, European stamp",
    "14 × 6mm high domed pale amethyst cabochon", "UK M", "7g", 1250,
    "A perfect, high domed pale amethyst cabochon in a beautifully proportioned ring. A classic piece of Scandinavian style."),
  preRing("PLR0031", 3, "Late 1800s Pale Sapphire Ring", "Believed to be 18ct yellow gold (unmarked)",
    "11 × 6mm long oval pale sapphire, possibly Ceylon, approx. 2.5–3ct", "UK I", "4.2g", 1300,
    "A handmade designer piece from the late 1800s. It shows all the marks of an individual craftsman rather than a large workshop."),
  preRing("PLR0032", 3, "Ceylon Sapphire Daisy Ring", "Stamped 9ct shank, with a thought to be white gold head",
    "7 pale Ceylon sapphires, very well matched", "UK M", "1.5g", 395,
    "A daisy of seven pale Ceylon sapphires, very well matched."),
  preRing("PLR0033", 3, "Mid 20th Century Bravingtons Sapphire & Diamond Ring", "18ct gold and platinum (stamped 18ct, Plat and Bravingtons)",
    "6 × 5mm sapphire, approx. 0.65ct; old cut diamonds on the shoulders, approx. 0.09ct", "UK L½", "3g", 895,
    "A deep, lustrous blue sapphire with old cut diamonds on stepped shoulders."),
  preRing("PLR0035", 3, "Blue Green Sapphire & Diamond Ring", "Yellow gold shank with a white gold head (stamped 18ct)",
    "3.5 × 3mm rectangular blue green sapphire, approx. 0.20ct; 10 eight cut diamonds, approx. 0.10ct", "UK N", "1.9g", 595,
    "A rectangular blue green sapphire framed by ten eight cut diamonds."),
  preRing("PLR0036", 4, "Lively Pale Blue Sapphire & Diamond Ring", "18ct gold, hallmarked",
    "3 Thai sapphires (one 5 × 4mm, two 4 × 3mm), approx. 0.97ct; 8 brilliant cut diamonds, approx. 0.15ct", "UK M", "3.1g", 1250,
    "Three high quality, lustrous Thai sapphires flanked by brilliant cut diamonds."),
  preRing("PLR0037", 2, "French Art Deco Bombé Ring", "18ct white gold shank with a platinum head, French eagle mark",
    "Sapphire; rose cut diamond points", "UK M", "3.3g", 1250,
    "A classic French Art Deco bombé ring, carved and millgrained and set with rose cut diamond points and cabochon sapphire."),
  preRing("PLR0038", 3, "Victorian Ruby & Diamond Cluster Ring, 1898", "18ct yellow gold, Birmingham hallmark 1898",
    "2.8 × 3.2mm oval pink ruby, approx. 0.15ct; 10 diamonds, approx. 0.15ct", "UK N½", "2.5g", 950,
    "A vibrant pink ruby surrounded by ten diamonds."),
  preRing("PLR0039", 4, "Colombian Emerald & Old Cut Diamond Cluster Ring", "Thought to be 18ct yellow gold with a platinum head (unmarked)",
    "Emerald, approx. 0.45ct, fine quality, thought to be Colombian; 12 old cut diamonds, approx. 0.70ct", "", "", 3700,
    "A fine emerald surrounded by ten old cut diamonds, with two more at the top of the shank, in a pretty pierced bezel."),
  preRing("PLR0040", 4, "Crystal Opal Ring, 1971", "18ct yellow gold, London hallmark 1971",
    "8.5 × 6.7mm crystal opal, approx. 0.80ct", "UK N½", "2.9g", 1100,
    "A very colourful crystal opal held by four double claws."),
  preRing("PLR0041", 2, "Edwardian Crystal Opal Ring", "Yellow gold, stamped 9ct",
    "9.5 × 7mm oval cabochon crystal opal", "UK J", "2.4g", 425,
    "An oval crystal opal with flashes of red, orange, yellow, blue and green in a millgrained rubover setting.")
];

window.SG_PRODUCTS = [
  {
    id: "sgr001", ref: "SGR001",
    name: "Rose Cut Pink Pear Shaped Sapphire Ring",
    category: "rings", price: 3700, stock: 1,
    metal: "18ct red gold",
    stones: "14 × 11mm rose cut pear shaped pink sapphire; halo of 28 diamonds and pink sapphires; 12 diamonds on the shoulders",
    size: "UK L½", weight: "4.5g",
    description: "This piece is set with a large pear shaped, 14mm x 11mm pink sapphire cut from the rough crystal. The rose cut is a traditional old diamond cut used for centuries. The stone is flat on the back and has triangular facets on the front giving the ring a feeling of the past. It is framed with pink sapphires and diamonds and set in 18ct red gold.",
    images: photos("SGR001", 2, 3)
  },
  {
    id: "sgr002", ref: "SGR002",
    name: "9.45ct Tanzanite & Diamond Ring",
    category: "rings", price: null, stock: 1,
    metal: "Platinum",
    stones: "9.45ct cushion cut tanzanite (13.9 × 11.8mm, AAA–AAAA quality); 54 brilliant cut diamonds, 0.63ct",
    size: "UK P", weight: "13g",
    description: "Nearly ten carats of top-grade tanzanite, the deep violet-blue stone found in only one place on earth, surrounded by 54 brilliant diamonds. A true showstopper.",
    images: photos("SGR002", 3)
  },
  {
    id: "sgr003", ref: "SGR003",
    name: "Pear Shaped Green Tourmaline & Blue Diamond Ring",
    category: "rings", price: 3400, stock: 1,
    metal: "Platinum",
    stones: "1.79ct pear shaped green tourmaline (10 × 7mm); halo of 28 blue diamonds",
    size: "UK N", weight: "9.9g",
    description: "A deep green tourmaline circled by a halo of blue diamonds. An unexpected colour pairing that works beautifully.",
    images: photos("SGR003", 2, 3)
  },
  {
    id: "sgr004", ref: "SGR004",
    name: "Purple Spinel Looping Diamond Ring",
    category: "rings", price: 7200, stock: 1,
    metal: "Platinum",
    stones: "3.94ct Madagascan purple spinel (10.8 × 9.1mm); 0.46ct brilliant cut diamonds",
    size: "UK K", weight: "10.8g",
    description: "A fine Madagascan spinel in a rich purple. It is set in a diamond “spaghetti looping ring” set with .46cts of brilliant cut diamonds.",
    images: photos("SGR004", 2, 3)
  },
  {
    id: "sgr005", ref: "SGR005",
    name: "Rubellite & Diamond Halo Ring",
    category: "rings", price: 3800, stock: 1,
    metal: "18ct white gold",
    stones: "10 × 8mm rubellite tourmaline; 0.25ct brilliant cut diamonds",
    size: "UK N", weight: "5.5g",
    description: "Rubellite is tourmaline at its most raspberry red. Here it sits in a fine diamond halo that carries on up both shoulders.",
    images: photos("SGR005", 2, 3)
  },
  {
    id: "sgr006", ref: "SGR006",
    name: "Radiant Cut Aquamarine Ring",
    category: "rings", price: 6400, stock: 1,
    metal: "Platinum",
    stones: "5.09ct radiant cut aquamarine (10mm); 0.29ct brilliant cut diamonds",
    size: "UK P", weight: "11g",
    description: "Over five carats of clear sea-blue aquamarine on diamond-set V shoulders, with a little double heart hidden on each side for whoever wears it.",
    images: photos("SGR006", 2, 3)
  },
  {
    id: "sgr007", ref: "SGR007",
    name: "Santa Maria Aquamarine Ring",
    category: "rings", price: 3995, stock: 1,
    metal: "Platinum",
    stones: "2.77ct emerald cut Santa Maria aquamarine (11 × 5.5mm); 8 blue diamonds, 0.22ct",
    size: "UK L", weight: "6.2g",
    description: "Santa Maria is the name for the most intense, saturated blue aquamarine. This one sits in an open boat setting so the light pours through, with four blue diamonds on each shoulder.",
    images: photos("SGR007", 2)
  },
  {
    id: "sgr008", ref: "SGR008",
    name: "Sapphire Wave Eternity Ring",
    category: "rings", price: 4600, stock: 1,
    metal: "18ct white gold",
    stones: "9 round blue sapphires, 1.21ct; two rows of brilliant cut diamonds, 0.21ct",
    size: "UK O½", weight: "6.3g",
    description: "Nine velvety, intensely blue sapphires ride a gentle wave between two rows of diamonds. Lovely on its own or worn alongside an engagement ring.",
    images: photos("SGR008", 2, 3)
  },
  {
    id: "sgr009", ref: "SGR009",
    name: "Yellow Chrysoberyl & Green Tourmaline Ring",
    category: "rings", price: 4400, stock: 1,
    metal: "18ct yellow gold",
    stones: "2.78ct cushion cut yellow chrysoberyl (7.5 × 7.9mm); two 6mm trilliant green tourmalines",
    size: "UK M", weight: "6.4g",
    description: "A sunny cushion of yellow chrysoberyl between two green tourmaline trilliants, with inverted hearts worked into the settings. Spring in a ring.",
    images: photos("SGR009", 2, 3, 4)
  },
  {
    id: "sgr010", ref: "SGR010",
    name: "Sapphire & Trapezoid Diamond Ring",
    category: "rings", price: null, stock: 1,
    metal: "Platinum",
    stones: "Approx. 2.85ct cushion cut sapphire (7mm); two trapezoid diamonds, approx. 0.40ct; two 2mm brilliant cut diamonds, 0.06ct",
    size: "UK I½", weight: "4.9g",
    description: "A fine cushion cut sapphire of nearly three carats, flanked by crisp trapezoid diamonds. Clean, architectural and timeless.",
    images: photos("SGR010", 2)
  },
  {
    id: "sgr011", ref: "SGR011",
    name: "Lime Tourmaline Tree Branch Ring",
    category: "rings", price: 3950, stock: 1,
    metal: "18ct yellow gold",
    stones: "4.25ct lime green tourmaline (11.2 × 9.6mm); natural brown diamonds",
    size: "UK O", weight: "5.2g",
    description: "A bright lime tourmaline caught in gold branches, with asymmetric claws and natural brown diamonds budding at the tips. One for the nature lover.",
    images: photos("SGR011", 2, 3, 4, 5)
  },
  {
    id: "sgr012", ref: "SGR012",
    name: "Wide Bombé Ring with Green, Blue & Pink Sapphires",
    category: "rings", price: 5400, stock: 1,
    metal: "18ct white gold",
    stones: "Green, blue and pink sapphires, 2.14ct in total",
    size: "UK Q", weight: "13.5g",
    description: "A bold 17mm Bombé ring set with green, blue and pink sapphires. Big, joyful and made to be noticed.",
    images: photos("SGR012", 2)
  },
  {
    id: "sgr013", ref: "SGR013",
    name: "Wide Bombé Ring with Green, Blue & Yellow Sapphires",
    category: "rings", price: 6450, stock: 1,
    metal: "18ct white gold",
    stones: "Green, blue and yellow sapphires, 2.21ct in total",
    size: "UK R", weight: "18g",
    description: "Sister to our pink bombé, in cooler greens and blues lit up with yellow sapphires.",
    images: photos("SGR013", 2, 3)
  },
  {
    id: "sgr014", ref: "SGR014",
    name: "Moonstone Bombé Ring",
    category: "rings", price: 4850, stock: 1,
    metal: "18ct yellow gold",
    stones: "13.5 × 10mm oval moonstone, superior quality",
    size: "UK R", weight: "11.85g",
    description: "A superior moonstone with real adularescence: the soft, cloud-like light that drifts across the stone as you move. Set in frosted and polished gold with twisted wire edges.",
    images: photos("SGR014", 2)
  },
  {
    id: "sgr015", ref: "SGR015",
    name: "Bombé Ring with Pink, Blue & Yellow Sapphires",
    category: "rings", price: 4450, stock: 1,
    metal: "18ct white gold",
    stones: "Blue, pink and yellow sapphires, approx. 0.60ct in total",
    size: "UK P½", weight: "11.2g",
    description: "A 12mm bombé ring with pink, blue and yellow sapphires and finished with twisted wire edging. Statement enough to notice, easy enough to wear every day.",
    images: photos("SGR015", 2, 3)
  },
  {
    id: "sgr016", ref: "SGR016",
    name: "Marquise Sapphire & Diamond Ring",
    category: "rings", price: 2950, stock: 1,
    metal: "18ct yellow gold",
    stones: "Marquise sapphire, approx. 0.25ct (6 × 3mm); six 1.5mm brilliant cut diamonds",
    size: "UK O", weight: "7.4g",
    description: "An 18ct yellow gold ring framing a slim marquise sapphire and six diamonds, edged in twisted gold wire. It has a lovely antique feel.",
    images: photos("SGR016", 2)
  },
  {
    id: "sgr017", ref: "SGR017",
    name: "Pink Sapphire Trilliant Band",
    category: "rings", price: 2200, stock: 1,
    metal: "18ct yellow gold",
    stones: "0.58ct trilliant pink sapphire (5.5mm)",
    size: "UK N½", weight: "4.3g",
    description: "A frosted gold band with softly waved edges and a single trilliant pink sapphire. Simple, tactile and a little bit playful.",
    images: photos("SGR017", 2)
  },
  {
    id: "sgr018", ref: "SGR018",
    name: "Three Colour Sapphire Ring",
    category: "rings", price: 4800, stock: 1,
    metal: "18ct yellow gold",
    stones: "Round yellow sapphire (6.5–7mm), pear pink sapphire (5 × 4mm), round blue sapphire (5mm); approx. 2.3ct in total",
    size: "UK N", weight: "9g",
    description: "Yellow, pink and blue sapphires in an open crossover setting. Three colours, three shapes, one cheerful ring.",
    images: photos("SGR018", 2, 3)
  },
  {
    id: "sgr019", ref: "SGR019",
    name: "Slim Bombé Ring with Pink & Blue Sapphires",
    category: "rings", price: 2750, stock: 1,
    metal: "18ct yellow gold",
    stones: "Two pink sapphires and one blue sapphire",
    size: "UK N½", weight: "6.4g",
    description: "An 8.5mm gold bombé with a blue sapphire between two pinks, finished with twisted wire edges. A little bit of colour for every day.",
    images: photos("SGR019", 2)
  },
  {
    id: "sgr020", ref: "SGR020",
    name: "Gemstone Stacking Rings, Set of Four",
    category: "rings", price: null, stock: 1,
    // Sold one by one: shown instead of "Price on request".
    priceText: "£1,100 each with a coloured stone, £1,400 with the diamond", cardPrice: "From £1,100",
    metal: "18ct yellow gold",
    stones: "Pink sapphire, spessartite garnet, green tourmaline, 0.25ct diamond",
    size: "UK K½", weight: "13.9g (set)",
    description: "Four gold stacking rings, each with its own stone: pink sapphire, fiery orange spessartite garnet, green tourmaline and a quarter-carat diamond. Wear them together or mix them up.",
    images: photos("SGR020", 2, 3, 4)
  },
  {
    id: "sgr021", ref: "SGR021",
    name: "Large Pink Rose Cut Sapphire Rubover Ring",
    category: "rings", price: 1000, stock: 1,
    metal: "18ct yellow gold",
    stones: "12.5 × 10.5mm pink sapphire",
    size: "UK M½", weight: "3.1g",
    description: "A generous pink sapphire in a smooth rubover setting on a slim gold band.",
    images: photos("SGR021")
  },
  {
    id: "sgr022", ref: "SGR022",
    name: "Oval Rose Cut Pink Sapphire Rubover Ring",
    category: "rings", price: 800, stock: 1,
    metal: "18ct yellow gold",
    stones: "8 × 6mm oval pink sapphire",
    size: "UK P", weight: "2.3g",
    description: "The smaller sibling: an oval pink sapphire in a clean rubover setting. Delicate enough to wear every day.",
    images: []
  },
  {
    id: "sgr023", ref: "SGR023",
    name: "Tsavorite & Diamond Cluster Ring",
    category: "rings", price: 1500, stock: 1,
    metal: "18ct yellow and white gold",
    stones: "6 × 4.5mm fine tsavorite garnet; 14 diamonds",
    size: "UK N", weight: "3g",
    description: "A classic flower cluster with a twist: a fine tsavorite, the brightest green in the garnet family, ringed by fourteen diamonds.",
    images: photos("SGR023", 2)
  },
  {
    id: "sgr024", ref: "SGR024",
    name: "Leaf & Branch Diamond Ring",
    category: "rings", price: 1300, stock: 1,
    metal: "18ct white gold",
    stones: "Diamond flowers",
    size: "UK L½", weight: "3.6g",
    description: "White gold leaves and branches wrap the finger, with little diamond flowers growing between them. Pretty and quietly sparkly.",
    images: photos("SGR024", 2)
  },
  {
    id: "sgr025", ref: "SGR025",
    name: "Curvy X Diamond Ring",
    category: "rings", price: 2700, stock: 1,
    metal: "Platinum",
    stones: "Three brilliant cut diamonds, 0.30ct",
    size: "UK N", weight: "5.5g",
    description: "Flowing curls of platinum cross over each other, with three brilliant cut diamonds set into the loops.",
    images: photos("SGR025", 2, 3)
  },
  {
    id: "sgr026", ref: "SGR026",
    name: "1.04ct Diamond Cluster Ring",
    category: "rings", price: 3400, stock: 1,
    metal: "18ct white gold",
    stones: "1.04ct of high colour, high clarity diamonds",
    size: "UK P", weight: "3.5g",
    description: "Over a carat of high colour, high clarity diamonds gathered into a cluster, with more diamonds running down the split shoulders.",
    images: photos("SGR026", 2)
  },
  // ---------- Necklaces (real stock, from the SG pendants sheet) ----------
  {
    id: "sgp0001", ref: "SGP0001",
    name: "Ruby & Diamond Lattice Pendant",
    category: "necklaces", price: 4600, stock: 1,
    metal: "18ct white gold",
    stones: "9 round rubies, 1.05ct; brilliant cut diamonds, 0.57ct",
    description: "A rhombus of nine deep red rubies set in a lattice pattern, separated by brilliant cut diamonds. Rich colour with plenty of sparkle.",
    images: pendantPhotos("SGP0001", 2)
  },
  {
    id: "sgp0002", ref: "SGP0002",
    name: "Purple Sapphire & Diamond Pendant",
    category: "necklaces", price: 1750, stock: 1,
    metal: "18ct white gold",
    stones: "1.18ct purple sapphire; diamonds, 0.17ct",
    description: "A vibrant purple sapphire of over a carat, set in white gold with a touch of diamonds.",
    images: pendantPhotos("SGP0002", 3)
  },
  {
    id: "sgp0003", ref: "SGP0003",
    name: "Architectural Three Diamond Pendant",
    category: "necklaces", price: 3900, stock: 1,
    metal: "18ct white gold",
    stones: "Emerald cut diamond, 0.50ct; square yellow diamond, 0.20ct; baguette diamond, 0.10ct",
    size: "On a 17in 18ct chain",
    description: "Three diamonds, three cuts: an emerald cut, a square yellow diamond and a baguette, set in clean architectural lines.",
    images: pendantPhotos("SGP0003", 1)
  },
  {
    id: "sgp0004", ref: "SGP0004",
    name: "Zambian Emerald & Diamond Pendant",
    category: "necklaces", price: 4650, stock: 1,
    metal: "18ct white gold",
    stones: "1.06ct fine Zambian emerald; diamonds, 0.11ct",
    description: "A fine Zambian emerald of just over a carat, set in white gold and finished with a touch of diamonds.",
    images: pendantPhotos("SGP0004", 2)
  },
  {
    id: "sgp0005", ref: "SGP0005",
    name: "Ethiopian Opal & Diamond Pendant",
    category: "necklaces", price: null, stock: 1,
    metal: "18ct white gold",
    stones: "7.9ct Ethiopian opal; brilliant cut diamonds, 0.75ct",
    description: "A 7.9ct Ethiopian opal showing intense flashes of orange, yellow and green, in a white gold mount swirling with diamonds. Delicate yet impressive, and a most exceptional piece.",
    images: pendantPhotos("SGP0005", 4)
  },
  {
    id: "sgp0006", ref: "SGP0006",
    name: "Three Colour Gemstone Drop Pendant",
    category: "necklaces", price: 3200, stock: 1,
    metal: "18ct yellow gold",
    stones: "5 × 4mm oval blue sapphire; 6mm cushion cut chrome green tourmaline; 10 × 7mm pear shaped rubellite; two natural brown diamonds",
    description: "Blue sapphire, chrome green tourmaline and a pear shape rubellite fall in a line of rich colour, with natural brown diamonds set between them.",
    images: pendantPhotos("SGP0006", 3)
  },
  {
    id: "sgp0007", ref: "SGP0007",
    name: "Hammered Gold Feather Pendant",
    category: "necklaces", price: 1200, stock: 1,
    metal: "18ct yellow gold",
    stones: "Diamonds, 0.10ct",
    description: "A hand-hammered gold feather with a vein of diamonds running down the centre. As featured in Cosmopolitan.",
    images: pendantPhotos("SGP0007", 1)
  },
  {
    id: "sgp0008", ref: "SGP0008",
    name: "Diamond Branch Statement Necklace",
    category: "necklaces", price: 7200, stock: 1,
    metal: "18ct white gold",
    stones: "Brilliant cut diamonds, 3.10ct",
    weight: "22g",
    description: "A magnificent diamond statement piece: branches of white gold set with over three carats of brilliant cut diamonds, spreading across the neckline.",
    images: pendantPhotos("SGP0008", 2)
  },
  {
    id: "sgp0009", ref: "SGP0009",
    name: "Ruby & Diamond Halo Pendant",
    category: "necklaces", price: 2300, stock: 1,
    metal: "18ct white gold",
    stones: "5 × 4mm ruby, 0.41ct; brilliant cut diamonds, 0.14ct",
    description: "A rich red ruby surrounded by a halo of brilliant cut diamonds.",
    images: pendantPhotos("SGP0009", 3)
  },
  {
    id: "sgp0010", ref: "SGP0010",
    name: "Fish Shape Diamond Pendant",
    category: "necklaces", price: 450, stock: 1,
    metal: "18ct white gold",
    stones: "Diamonds",
    description: "A slender fish shape outlined in diamonds. Light, elegant and easy to wear every day.",
    images: pendantPhotos("SGP0010", 3)
  },
  {
    id: "sgp0011", ref: "SGP0011",
    name: "Gold Pizza Slice Pendant",
    category: "necklaces", price: 900, stock: 1,
    metal: "18ct yellow gold",
    stones: "7 brilliant cut diamonds",
    description: "A slice of 18ct gold pizza with seven brilliant cut diamonds along the crust. Available in pepperoni, American hot and Margherita.",
    images: pendantPhotos("SGP0011", 2)
  },
  {
    id: "sgp0012", ref: "SGP0012",
    name: "White & Yellow Diamond Swirl Pendant",
    category: "necklaces", price: 595, stock: 1,
    metal: "18ct white gold",
    stones: "Two white diamonds and one yellow diamond, 0.17ct in total",
    description: "A playful white gold swirl set with two white diamonds and one yellow.",
    images: pendantPhotos("SGP0012", 3)
  },
  {
    id: "sgp0013", ref: "SGP0013",
    name: "Pear Shaped Emerald & Rose Cut Diamond Pendant",
    category: "necklaces", price: 675, stock: 1,
    metal: "18ct yellow gold",
    stones: "Pear shaped emerald; 3 rose cut diamonds",
    description: "A pear shaped emerald hanging beneath a little cluster of three rose cut diamonds.",
    images: pendantPhotos("SGP0013", 2)
  },
  {
    id: "sgp0014", ref: "SGP0014",
    name: "Rose Cut Pink Sapphire & Diamond Slice Pendant",
    category: "necklaces", price: 825, stock: 1,
    metal: "18ct yellow gold",
    stones: "10 × 8mm rose cut pink sapphire; slice of diamond",
    description: "A 10 × 8mm rose cut pink sapphire hanging from a slice of diamond, all in yellow gold.",
    images: pendantPhotos("SGP0014", 2)
  },
  {
    id: "sgp0015", ref: "SGP0015",
    name: "Emerald & Diamond Slice Necklace",
    category: "necklaces", price: 850, stock: 1,
    metal: "18ct yellow gold",
    stones: "Two pear shaped emeralds and one rectangular emerald; pear shaped slice of diamond",
    description: "Three emeralds set into a fine gold chain, with a pear shaped slice of diamond as the drop.",
    images: pendantPhotos("SGP0015", 1)
  },
  {
    id: "sgp0016", ref: "SGP0016",
    name: "Big S Diamond Pendant",
    category: "necklaces", price: 595, stock: 1,
    metal: "18ct white and yellow gold",
    stones: "Brilliant cut diamonds, 0.37ct",
    description: "A bold S in white and yellow gold, set with a line of brilliant cut diamonds.",
    images: pendantPhotos("SGP0016", 1)
  },
  {
    id: "sgp0017", ref: "SGP0017",
    name: "Cultured Pearl & Diamond Pendant",
    category: "necklaces", price: 650, stock: 1,
    metal: "18ct yellow gold",
    stones: "6.5–7mm cultured pearl; diamond, 0.07ct",
    description: "A lustrous cultured pearl with a little diamond above it. A classic that goes with everything.",
    images: pendantPhotos("SGP0017", 2)
  },
  {
    id: "sgp0018", ref: "SGP0018",
    name: "Diamond Spiral Pendant",
    category: "necklaces", price: 695, stock: 1,
    metal: "14ct white gold",
    stones: "11 brilliant cut diamonds, 0.20ct",
    description: "A white gold spiral set with eleven brilliant cut diamonds.",
    images: pendantPhotos("SGP0018", 2)
  },
  {
    id: "sgp0019", ref: "SGP0019",
    name: "Princess Cut Diamond Cross",
    category: "necklaces", price: 800, stock: 1,
    metal: "18ct white gold",
    stones: "24 princess cut diamonds, 0.36ct",
    weight: "2.3g",
    description: "A white gold cross set with twenty-four princess cut diamonds.",
    images: pendantPhotos("SGP0019", 2)
  },
  {
    id: "sgp0020", ref: "SGP0020",
    name: "Square Pendant with Diamond",
    category: "necklaces", price: 450, stock: 1,
    metal: "18ct white gold",
    stones: "Diamond, 0.09ct",
    description: "A neat white gold square with a single diamond, hung from a chunky bail.",
    images: pendantPhotos("SGP0020", 2)
  },
  {
    id: "sgp0021", ref: "SGP0021",
    name: "Gold Cross with Diamond Set Centre",
    category: "necklaces", price: 750, stock: 1,
    metal: "18ct yellow and white gold",
    stones: "Diamonds",
    description: "A yellow gold cross with a smaller diamond-set white gold cross at its centre.",
    images: pendantPhotos("SGP0021", 2)
  },
  {
    id: "sgp0022", ref: "SGP0022",
    name: "Platinum Diamond Ladle Pendant",
    category: "necklaces", price: 1400, stock: 1,
    metal: "Platinum",
    stones: "0.50ct brilliant cut diamond, H–I colour, SI1–2 clarity",
    description: "A half-carat brilliant cut diamond held in a sweeping platinum “ladle”.",
    images: pendantPhotos("SGP0022", 2)
  },
  {
    id: "sgp0023", ref: "SGP0023",
    name: "Blue Sapphire Gold Cross",
    category: "necklaces", price: 650, stock: 1,
    metal: "18ct yellow gold",
    stones: "Blue sapphire",
    description: "A yellow gold cross with a blue sapphire set in the centre.",
    images: pendantPhotos("SGP0023", 2)
  },
  {
    id: "sgp0024", ref: "SGP0024",
    name: "The Ashes Cricket Pendant",
    category: "necklaces", price: 550, stock: 1,
    metal: "Yellow gold",
    stones: "Ruby",
    description: "The last ball of the fifth day of the last Test, for England to win the Ashes! Gold stumps, with a ruby for the ball.",
    images: pendantPhotos("SGP0024", 2)
  },
  {
    id: "sgp0025", ref: "SGP0025",
    name: "Gold Heart Pendant with Three Diamonds",
    category: "necklaces", price: 425, stock: 1,
    metal: "18ct yellow gold",
    stones: "3 diamonds",
    description: "A softly rounded gold heart set with three diamonds.",
    images: pendantPhotos("SGP0025", 2)
  },
  ...PEARLS,
  ...BEADS,
  ...EARRINGS,
  ...PRELOVED_RINGS,
  ...PRELOVED_EARRINGS
];

window.SG_CATEGORIES = [
  { id: "rings", label: "Rings" },
  { id: "necklaces", label: "Necklaces" },
  { id: "earrings", label: "Earrings" },
  { id: "pearls", label: "Pearls",
    // Section introduction: { h: "..." } is a heading, { p: "..." } a paragraph.
    intro: [
      { h: "Pearl Buying" },
      { p: "Simon has travelled for many years seeking the best pearls and beads. He realised that you have to go to the places where the special pearls are found and traded to get the best. Every row of pearls we offer has been hand picked by Simon." },
      { h: "The Best Pearls Need the Best Clasps" },
      { p: "“First Clasp” was the company Simon and his son Phillipe founded. They were so disappointed that there were no clasps of quality or design available in the UK that they decided to go to Italy, home of design and manufacturing, to track down the best manufacturers of high quality clasps. We have designed and manufactured to the highest standards. Our clasps have high tensile steel springs, are beautifully finished, and the silver ones have been rhodium plated to stop them tarnishing and keep a high polish." }
    ] },
  { id: "beads", label: "Semi-Precious Beads",
    intro: [
      { h: "What Makes a Bead Beautiful?" },
      { p: "Humanity has been making and using beads for over 100,000 years, to adorn the body and to communicate without words. Their use and beauty have been part of jewellery making ever since. We all remember an elderly relative wearing them, and often they are passed down from generation to generation." },
      { p: "I love their significance. Cut them with care, string them soundly and clasp them with the best!" },
      { p: "Most beads are cut from the offcuts of rock left over from making semi-precious stones. Small producers understand how to make a bead beautiful: they cut from the raw material. These are the ones I choose." },
      { p: "Unusual materials, engaging shapes and well-proportioned dimensions. Take a look at ours." },
      { p: "Simon the Passionate" },
      // A panel that stands out beside the introduction.
      { panel: {
        title: "Beads \u00b7 Pearls \u00b7 Beads \u00b7 Pearls",
        points: [
          "These are statement pieces of exceptional quality.",
          "All beads have been cut and polished to the highest standard.",
          "All qualities and classifications have been declared truthfully.",
          "Simon has hand picked each row of beads.",
          "Strung with our own designed clasps on matching colour silk."
        ],
        badge: "Free of charge",
        note: "All stringing is guaranteed. If the stringing fails, return it to us and we will re-string it free of charge."
      } }
    ] },
  { id: "preloved-rings", label: "Pre-Loved Rings" },
  { id: "preloved-earrings", label: "Pre-Loved Earrings" }
];

/*
 * STORIES — bespoke case studies and testimonials.
 *
 * Fields:
 *   id, title, type (one of the STORY_TYPES ids below), year
 *   summary   one line shown on the stories grid
 *   quote     optional customer words, shown large (leave "" if none)
 *   quoteBy   who said it
 *   story     list of paragraphs
 *   cover     main finished photo
 *   process   list of { img, caption } showing the design and making
 */
// Story categories shown as filters. Add more here once you have stories for them,
// e.g. { id: "engagement", label: "Engagement & Wedding" }.
window.SG_STORY_TYPES = [
  { id: "old-to-new", label: "Old to New" },
  { id: "commission", label: "Commissions" }
];

window.SG_STORIES = [
  {
    id: "eternity-ring-from-grannys-ring",
    title: "Granny's Ring, Reborn as an Eternity Ring",
    type: "old-to-new",
    year: 2015,
    summary: "A worn three-stone ring with a chipped diamond becomes a modern half-eternity ring.",
    quote: "",
    quoteBy: "",
    story: [
      "Granny's old three-stone diamond ring had worn claws and a chipped diamond. The lady loved it but wanted something a little more modern.",
      "She was thinking about an eternity ring, but only had three diamonds and didn't want to spend a lot more. I came up with the idea of putting marquise diamonds in between. Because they are long but narrow stones they don't weigh much, so they are not so expensive.",
      "The design goes more than halfway round the finger, so it looks like a full eternity ring. Her grandmother's old cut diamonds were repaired and repolished and now sit at the heart of something she wears every day."
    ],
    cover: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-4.jpg",
    process: [
      { img: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-1.jpg", caption: "Granny's old ring: worn claws and a chipped diamond" },
      { img: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-2.jpg", caption: "Design in yellow gold with “lights” in the settings" },
      { img: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-3.jpg", caption: "Design in white gold with plain settings" },
      { img: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-5.jpg", caption: "The old cut diamond, repaired and repolished" },
      { img: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-6.jpg", caption: "Close up of a new marquise diamond" },
      { img: OLD + "2015/11/Eternity-Ring-with-Marquise-Diamonds-4.jpg", caption: "The finished ring in yellow and white gold" }
    ]
  },
  {
    id: "orange-sapphire-40th-ring",
    title: "A Mandarin Sapphire for Her 40th",
    type: "commission",
    year: 2015,
    summary: "“Help Simon, it's her 40th, what shall I do?” A 4.86ct platinum ring, built stone by stone.",
    quote: "Help Simon, it's her 40th, what shall I do?",
    quoteBy: "The phone call that started it",
    story: [
      "A man calls my mobile: “Help Simon, it's her 40th, what shall I do?” A few questions later we have established it needs to be a ring, bold colours, BIG, and sapphire is her birthstone. That's a good start.",
      "I chose a collection of sapphires in different shapes and colours: pink, blue, green, yellow, purple and mandarin orange, in round, square, cushion, heart and oval. Then a similar selection of paired diamonds to go either side.",
      "He came to the workshop to work through the choices with me. We talked about hair colour, skin tone and the colours she wears. She has dark hair and favours autumnal colours, so we narrowed it down to orange, purple and yellow. I laid the diamond pairs out in Blu Tack and we moved each stone between the choices.",
      "She doesn't like hearts, the rounds are too normal, the trilliants too pointed. Every “no” helps. The emerald cut diamonds were the answer: they contrast with the cut of the orange sapphire and are classy, sublime in my opinion.",
      "With stones this big the ring is all about making the setting almost disappear. A classic style was decided and he trusted me with the rest. I even guessed the size right. A very happy customer, and a very happy wife."
    ],
    cover: OLD + "2015/11/10-finish.jpg",
    process: [
      { img: OLD + "2015/11/1-stones-and-metal.jpg", caption: "Stones and metal" },
      { img: OLD + "2015/11/2-stones-and-bezels.jpg", caption: "Stones and bezels" },
      { img: OLD + "2015/10/3-backholing.jpg", caption: "Backholing" },
      { img: OLD + "2015/11/4-metal-for-band-with-bezels-and-stones.jpg", caption: "Metal for the band, with bezels and stones" },
      { img: OLD + "2015/11/5-soldering-shank.jpg", caption: "Soldering the shank" },
      { img: OLD + "2015/11/6-bezels-and-shank.jpg", caption: "Bezels and shank" },
      { img: OLD + "2015/11/7-bezels-and-shank-joined-with-bottom-gallery.jpg", caption: "Bezels and shank joined with the bottom gallery" },
      { img: OLD + "2015/11/8-claws-on.jpg", caption: "Claws on" },
      { img: OLD + "2015/11/9-ready-to-be-set.jpg", caption: "Ready to be set" },
      { img: OLD + "2015/11/10-finish.jpg", caption: "The finished ring" }
    ]
  },
  {
    id: "curly-wurly-necklace",
    title: "The Curly Wurly Necklace: 300 Diamonds",
    type: "commission",
    year: 2015,
    summary: "“Something to make her feel really special.” Over 300 hand set diamonds around an Edwardian stone.",
    quote: "I want something to make her feel really special.",
    quoteBy: "The brief",
    story: [
      "I love the idea that the jewellery I make is worn every day and becomes part of someone's life. But there are times when something special is needed. This is one of those pieces you don't wear to Sainsbury's!",
      "The brief was loose: “I want something to make her feel really special.” So this is what I made. There are over 300 diamonds, all hand set. The focal diamond is a 1.4ct transition cut stone, cut in Edwardian times before the modern brilliant cut was invented.",
      "It lends a vintage feel to a piece made with very traditional methods, but when you see it, it feels modern. It began as a hand drawn sketch and was pierced out of a single sheet of gold."
    ],
    cover: OLD + "2015/11/finished-exquisite-necklace.jpg",
    process: [
      { img: OLD + "2015/11/1original-had-drawn-sketch-1241-727.jpg", caption: "The original hand drawn sketch" },
      { img: OLD + "2015/11/2CAD-necklace-design-975-571.jpg", caption: "CAD design" },
      { img: OLD + "2015/11/3design-on-sheet-of-gold-1280.jpg", caption: "Design marked out on a sheet of gold" },
      { img: OLD + "2015/11/4starting-piercing-out-1280.jpg", caption: "Starting to pierce out" },
      { img: OLD + "2015/11/5cut-out-diamond-holes-drilled-1280.jpg", caption: "Cut out, diamond holes drilled" },
      { img: OLD + "2015/11/6slightly-domed-1280.jpg", caption: "Slightly domed" },
      { img: OLD + "2015/11/9fully-done-back-holes-1280.jpg", caption: "All the back holes done" },
      { img: OLD + "2015/11/10making-back-bezel-1280-750.jpg", caption: "Making the back bezel" },
      { img: OLD + "2015/11/old-cut-diamond-detail.jpg", caption: "The Edwardian transition cut diamond" },
      { img: OLD + "2015/11/finished-exquisite-necklace.jpg", caption: "Finished" }
    ]
  },
  {
    id: "curly-wurly-earrings",
    title: "Matching Earrings, One Christmas Later",
    type: "commission",
    year: 2015,
    summary: "The same customer came back a year later for earrings to match the Curly Wurly necklace.",
    quote: "You know what Simon, she loved the necklace so much I just couldn't go wrong with a pair of earrings to match!",
    quoteBy: "Returning customer",
    story: [
      "I love it when my customers think ahead. Last Christmas he bought the Curly Wurly necklace, and this year he came back to the workshop.",
      "A pair of 0.50ct diamonds with diamond halos sit comfortably on the ear, then a matching curling pattern leads down to a pair of 0.90ct GIA certified stones. The perfect match for the necklace, and once again a very happy wife."
    ],
    cover: OLD + "2015/11/15-finished-Diamond-and-White-Gold-Earrings.jpg",
    process: [
      { img: OLD + "2015/11/1-cad-design.jpg", caption: "First CAD ideas" },
      { img: OLD + "2015/11/10-cad-design.jpg", caption: "CAD design development" },
      { img: OLD + "2015/11/12-cad-render.jpg", caption: "Rendered design" },
      { img: OLD + "2015/11/13-cad-render.jpg", caption: "Rendered design, alternative view" },
      { img: OLD + "2015/11/earring-detail.jpg", caption: "Earring detail" },
      { img: OLD + "2015/11/15-finished-Diamond-and-White-Gold-Earrings1.jpg", caption: "The finished earrings" }
    ]
  },
  {
    id: "three-stone-platinum-ring",
    title: "Three Stone Platinum Ring, New from Old",
    type: "old-to-new",
    year: 2015,
    summary: "A customer's own sapphire and diamonds redesigned in CAD, then cast in platinum.",
    quote: "",
    quoteBy: "",
    story: [
      "This ring was made using stones from a customer's old jewellery. We designed it together on screen, trying it in white and in yellow gold before choosing platinum.",
      "Seeing the render first means there are no surprises: you know exactly what you are getting before I cut a piece of metal."
    ],
    cover: OLD + "2015/11/Diamond-Sapphire-3-Stone-Platinum-Ring2.jpg",
    process: [
      { img: OLD + "2015/11/1-cad-render-white-gold.jpg", caption: "CAD render in white gold" },
      { img: OLD + "2015/11/2-cad-render-yellow-gold.jpg", caption: "CAD render in yellow gold" },
      { img: OLD + "2015/11/cast-ring-sapphire-diamond.jpg", caption: "The cast ring with the sapphire and diamonds" },
      { img: OLD + "2015/11/Diamond-Sapphire-3-Stone-Platinum-Finished-Ring.jpg", caption: "The finished ring" }
    ]
  }
];
