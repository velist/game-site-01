import { applySecurityHeaders } from "./headers.js";
import { apexRedirectTarget } from "./redirect.js";

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: (input: Request) => Promise<Response> } }} env
   */
  async fetch(request, env) {
    const target = apexRedirectTarget(request.url);
    if (target) {
      const url = new URL(request.url);
      console.log(
        JSON.stringify({
          message: "redirect www to apex",
          method: request.method,
          path: url.pathname,
        }),
      );
      return Response.redirect(target, 301);
    }

    try {
      const asset = await env.ASSETS.fetch(request);
      const headers = new Headers(asset.headers);
      applySecurityHeaders(headers);
      return new Response(asset.body, {
        status: asset.status,
        statusText: asset.statusText,
        headers,
      });
    } catch (error) {
      console.error(
        JSON.stringify({
          message: "asset fetch failed",
          error: error instanceof Error ? error.message : String(error),
        }),
      );
      const headers = new Headers({
        "content-type": "text/plain; charset=utf-8",
      });
      applySecurityHeaders(headers);
      return new Response("The page could not be loaded.", {
        status: 500,
        headers,
      });
    }
  },
};
