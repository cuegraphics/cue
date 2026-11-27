import { describe, expect, it } from "bun:test";
import worker from "../worker";

function createEnv(files: Record<string, string>) {
  return {
    ASSETS: {
      async fetch(req: Request): Promise<Response> {
        const { pathname } = new URL(req.url);
        const body = files[pathname];
        if (body === undefined) {
          return new Response("Not found", { status: 404 });
        }
        return new Response(body, { status: 200 });
      },
    },
  };
}

describe("cue-site worker", () => {
  it("returns 204 for /favicon.ico", async () => {
    const res = await worker.fetch(new Request("https://cue.graphics/favicon.ico"), createEnv({}));
    expect(res.status).toBe(204);
  });

  it("attaches cross-origin isolation headers to assets", async () => {
    const env = createEnv({ "/index.html": "<html>cue</html>" });
    const res = await worker.fetch(new Request("https://cue.graphics/index.html"), env);
    expect(res.status).toBe(200);
    expect(res.headers.get("Cross-Origin-Opener-Policy")).toBe("same-origin");
    expect(res.headers.get("Cross-Origin-Embedder-Policy")).toBe("require-corp");
  });

  it("falls back to /index.html for unknown extensionless routes", async () => {
    const env = createEnv({ "/index.html": "<html>cue</html>" });
    const res = await worker.fetch(new Request("https://cue.graphics/docs"), env);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("<html>cue</html>");
  });
});
