import assert from "node:assert/strict";
import test from "node:test";
import { crossOriginFrameOk } from "../public/js/frame-state.js";

test("a cross-origin frame that throws is treated as loaded", () => {
  assert.equal(
    crossOriginFrameOk(() => {
      throw new DOMException("blocked", "SecurityError");
    }),
    true,
  );
});

test("about:blank means the embed was blocked or has not loaded", () => {
  assert.equal(crossOriginFrameOk(() => "about:blank"), false);
  assert.equal(crossOriginFrameOk(() => "about:srcdoc"), false);
  assert.equal(crossOriginFrameOk(() => ""), false);
});

test("a readable non-about url counts as loaded", () => {
  assert.equal(crossOriginFrameOk(() => "https://pet-the-cat.pages.dev/"), true);
});
