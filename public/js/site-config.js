/**
 * SITE CONFIG — edit this file to turn on ads, analytics, and the contact address.
 * Do not paste the AdSense or Analytics snippets into the HTML files.
 *
 * ADSENSE
 * 1. Set adsensePublisherId to your publisher id, including the ca-pub- prefix.
 * 2. Create two ad units and paste their numeric slot ids below.
 *    belowStage is the slot under the game. midContent is the slot under the guide.
 *    Both sit in normal page flow. They are never positioned over the iframe.
 * 3. Leave a slot as "" to keep that placement off.
 * When the publisher id is valid, the site loads:
 *   https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=YOUR_ID
 *
 * GOOGLE ANALYTICS 4
 * Set ga4MeasurementId to the measurement id from GA4 (it looks like G-XXXXXXXXXX).
 * The site then loads https://www.googletagmanager.com/gtag/js?id=YOUR_ID
 * Leave it as "" to keep analytics off.
 *
 * CONTACT
 * contactEmail is shown on the contact, privacy, and terms pages when JavaScript runs.
 * The same address is also written into those HTML files so it still appears with
 * JavaScript off. Keep the two in sync. `npm run check` fails if they differ.
 */
const SITE_CONFIG = {
  contactEmail: "hello@catpettingsim.com",
  adsensePublisherId: "",
  adSlots: {
    belowStage: "",
    midContent: "",
  },
  ga4MeasurementId: "",
};

export default SITE_CONFIG;
