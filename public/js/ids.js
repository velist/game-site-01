/** @param {string} value */
export function isAdsensePublisherId(value) {
  return /^ca-pub-\d{10,20}$/.test(value);
}

/** @param {string} value */
export function isAdSlotId(value) {
  return /^\d{6,20}$/.test(value);
}

/** @param {string} value */
export function isGa4Id(value) {
  return /^G-[A-Z0-9]{4,20}$/.test(value);
}
