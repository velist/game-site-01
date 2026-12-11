/**
 * Headers for our pages. frame-ancestors only stops other sites from embedding
 * this fan site. It does not block the Pet the Cat iframe, AdSense, or Analytics.
 * A script-src policy is intentionally omitted so those tags can be turned on
 * from public/js/site-config.js without a Worker change.
 * @param {Headers} headers
 */
export function applySecurityHeaders(headers) {
  headers.set("x-content-type-options", "nosniff");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("x-frame-options", "SAMEORIGIN");
  headers.set("content-security-policy", "frame-ancestors 'self'");
  headers.set(
    "permissions-policy",
    'camera=(), microphone=(), geolocation=(), payment=(), fullscreen=(self "https://pet-the-cat.pages.dev"), autoplay=(self "https://pet-the-cat.pages.dev")',
  );
}
