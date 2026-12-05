/*
 * Site settings — edit these values, nothing else needs to change.
 */
window.SG_CONFIG = {
  businessName: "Simon Gorgin",
  tagline: "and Daughter Jewellers",
  email: "simon@simongorgin.com",
  phone: "07970 510141",
  phoneIntl: "+447970510141",
  instagram: "https://www.instagram.com/sgorginjewelleranddaughter/",
  instagramHandle: "@sgorginjewelleranddaughter",
  currency: "GBP",

  // Form handling. Create a free form at https://formspree.io and paste its
  // endpoint here (e.g. "https://formspree.io/f/abcdwxyz"). While empty, the
  // consultation and contact forms open the visitor's email app instead.
  formEndpoint: "",

  // Optional booking link (Calendly, Cal.com, Google Calendar appointment page).
  // When set, a "Pick a time now" button appears after a consultation request.
  bookingUrl: "",

  // Payments. When the site is on Netlify with the Stripe key set (see README),
  // change this to "/.netlify/functions/checkout" to switch on card payments.
  // While empty, "Checkout" emails the order to you so you can take payment
  // by phone or bank transfer.
  checkoutEndpoint: "",

  // Asks customers to get in touch before buying. Shown on a product page once
  // the piece is in the basket, and on the basket page. Set to false to remove it.
  paymentNotice: true
};
