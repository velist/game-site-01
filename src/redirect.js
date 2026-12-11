export const APEX_HOST = "catpettingsim.com";
export const WWW_HOST = "www.catpettingsim.com";

/**
 * Return the apex URL when the request host is www, otherwise null.
 * Only the exact www hostname is redirected, so this cannot be used as an open redirect.
 * @param {string} requestUrl
 * @returns {string | null}
 */
export function apexRedirectTarget(requestUrl) {
  const url = new URL(requestUrl);
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (host !== WWW_HOST) return null;
  url.hostname = APEX_HOST;
  url.protocol = "https:";
  url.port = "";
  return url.toString();
}
