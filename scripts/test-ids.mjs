import assert from "node:assert/strict";
import test from "node:test";
import { isAdsensePublisherId, isAdSlotId, isGa4Id } from "../public/js/ids.js";

test("ad and analytics ids stay off until they match the real formats", () => {
  assert.equal(isAdsensePublisherId(""), false);
  assert.equal(isAdsensePublisherId("ca-pub-"), false);
  assert.equal(isAdsensePublisherId("ca-pub-1234567890123456"), true);
  assert.equal(isAdSlotId(""), false);
  assert.equal(isAdSlotId("1234567890"), true);
  assert.equal(isAdSlotId("slot"), false);
  assert.equal(isGa4Id(""), false);
  assert.equal(isGa4Id("G-ABC123XYZ"), true);
  assert.equal(isGa4Id("UA-123"), false);
});
