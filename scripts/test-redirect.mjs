import assert from "node:assert/strict";
import test from "node:test";
import { applySecurityHeaders } from "../src/headers.js";
import { apexRedirectTarget } from "../src/redirect.js";

test("www redirects to the https apex and keeps the path and query", () => {
  assert.equal(
    apexRedirectTarget("http://www.catpettingsim.com/about?ref=1"),
    "https://catpettingsim.com/about?ref=1",
  );
  assert.equal(
    apexRedirectTarget("https://WWW.catpettingsim.com/contact"),
    "https://catpettingsim.com/contact",
  );
  assert.equal(
    apexRedirectTarget("https://www.catpettingsim.com/"),
    "https://catpettingsim.com/",
  );
});

test("only the exact www host is redirected", () => {
  assert.equal(apexRedirectTarget("https://catpettingsim.com/about"), null);
  assert.equal(apexRedirectTarget("https://catpettingsim.workers.dev/"), null);
  assert.equal(apexRedirectTarget("http://localhost:8787/"), null);
  assert.equal(
    apexRedirectTarget("https://www.catpettingsim.com.evil.example/about"),
    null,
  );
  assert.equal(apexRedirectTarget("https://wwww.catpettingsim.com/"), null);
});

test("security headers allow the game frame and future ad scripts", () => {
  const headers = new Headers();
  applySecurityHeaders(headers);
  const csp = headers.get("content-security-policy");
  assert.equal(csp, "frame-ancestors 'self'");
  assert.equal(csp.includes("script-src"), false);
  assert.match(headers.get("permissions-policy"), /pet-the-cat\.pages\.dev/);
  assert.equal(headers.get("x-content-type-options"), "nosniff");
});
