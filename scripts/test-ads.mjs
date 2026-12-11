import assert from "node:assert/strict";
import test from "node:test";
import { hasAdsenseScript } from "../public/js/ads.js";

const client = "ca-pub-3274177369095804";
const staticSrc =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3274177369095804";

test("the static AdSense tag counts as already loaded", () => {
  assert.equal(hasAdsenseScript([staticSrc], client), true);
  assert.equal(hasAdsenseScript([], client), false);
  assert.equal(hasAdsenseScript(["https://example.com/ads.js"], client), false);
  assert.equal(
    hasAdsenseScript(
      ["https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-000"],
      client,
    ),
    false,
  );
});
