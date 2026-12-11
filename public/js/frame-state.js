/**
 * Decide whether a framed document actually loaded.
 * A cross-origin page throws when its location is read, which means the frame
 * is showing that page. A blocked frame stays on a readable about:blank document.
 * @param {() => string} readHref
 * @returns {boolean}
 */
export function crossOriginFrameOk(readHref) {
  try {
    const href = readHref();
    if (!href || href === "about:blank" || href.startsWith("about:")) return false;
    return true;
  } catch {
    return true;
  }
}
