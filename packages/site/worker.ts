export interface SiteEnv {
  ASSETS: { fetch(req: Request): Promise<Response> };
}

function withHeaders(res: Response): Response {
  const out = new Response(res.body, res);
  out.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  out.headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  return out;
}

export default {
  async fetch(request: Request, env: SiteEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }
    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404 && !url.pathname.includes(".")) {
      return withHeaders(await env.ASSETS.fetch(new Request(new URL("/index.html", url.origin))));
    }
    return withHeaders(assetRes);
  },
};
