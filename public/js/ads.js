const ADSENSE_SCRIPT = "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";

/**
 * True when a page already has the AdSense loader for this publisher.
 * The static tag in each HTML file is what the AdSense crawler reads.
 * @param {string[]} sources
 * @param {string} client
 */
export function hasAdsenseScript(sources, client) {
  return sources.some((src) => src.includes(ADSENSE_SCRIPT) && src.includes(client));
}
