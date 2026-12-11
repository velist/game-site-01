/**
 * SITE CONFIG — publisher id, ad slots, analytics, and the contact address.
 * The AdSense loader is already in every HTML head. Do not add a second copy.
 * Do not paste the Analytics snippet into the HTML files.
 *
 * ADSENSE
 * adsensePublisherId is set. The same client is also in a script tag in the
 * head of every HTML page, which is what the AdSense crawler reads.
 * main.js must not add that script a second time.
 * Create ad units later and paste their numeric slot ids below.
 * belowStage is the slot under the game. midContent is the slot under the guide.
 * Both sit in normal page flow. They are never positioned over the iframe.
 * Leave a slot as "" to keep that placement off. With no slot ids, Auto ads
 * can still be turned on from the AdSense dashboard.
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
  contactEmail: "vee5208@gmail.com",
  adsensePublisherId: "ca-pub-3274177369095804",
  adSlots: {
    belowStage: "",
    midContent: "",
  },
  ga4MeasurementId: "",
};

export default SITE_CONFIG;
