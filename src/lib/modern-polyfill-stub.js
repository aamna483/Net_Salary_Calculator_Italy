/**
 * Replaces Next.js polyfill-module for modern-only targets.
 * Baseline 2020+ features (Array.at, flat, Object.fromEntries, etc.) are native.
 * Keep URL.canParse for Safari 16.4 (Next.js 15 minimum; canParse lands in Safari 17).
 */
if (!("canParse" in URL)) {
  URL.canParse = function (url, base) {
    try {
      // eslint-disable-next-line no-new
      new URL(url, base);
      return true;
    } catch {
      return false;
    }
  };
}
