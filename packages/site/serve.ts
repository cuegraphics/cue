import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 3000);

async function buildBundle(): Promise<string> {
  const result = await Bun.build({
    entrypoints: [join(dir, "src/app.tsx")],
    target: "browser",
    format: "esm",
  });
  if (!result.success) {
    throw new Error(result.logs.map((l) => l.message).join("\n"));
  }
  return result.outputs[0].text();
}

function buildCss(): string {
  const tw = Bun.spawnSync(["bunx", "tailwindcss", "-i", join(dir, "src/style.css")], {
    cwd: dir,
    stdout: "pipe",
    stderr: "inherit",
  });
  if (tw.exitCode !== 0) {
    throw new Error(`tailwindcss exited with code ${tw.exitCode}`);
  }
  return tw.stdout.toString();
}

const server = Bun.serve({
  port,
  async fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }
    if (pathname === "/app.js") {
      return new Response(await buildBundle(), {
        headers: { "content-type": "application/javascript; charset=utf-8" },
      });
    }
    if (pathname === "/app.css") {
      return new Response(buildCss(), {
        headers: { "content-type": "text/css; charset=utf-8" },
      });
    }
    return new Response(Bun.file(join(dir, "index.html")), {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
});

console.log(`cue.graphics dev server listening on http://localhost:${server.port}`);
