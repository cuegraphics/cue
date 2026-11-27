import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = join(dir, "dist-site");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const build = await Bun.build({
  entrypoints: [join(dir, "src/app.tsx")],
  target: "browser",
  format: "esm",
  minify: true,
});

if (!build.success) {
  console.error(build.logs);
  process.exit(1);
}

await Bun.write(join(outDir, "app.js"), await build.outputs[0].text());

const tw = Bun.spawnSync(
  [
    "bunx",
    "tailwindcss",
    "-i",
    join(dir, "src/style.css"),
    "-o",
    join(outDir, "app.css"),
    "--minify",
  ],
  { cwd: dir, stdout: "inherit", stderr: "inherit" },
);

if (tw.exitCode !== 0) {
  process.exit(tw.exitCode);
}

copyFileSync(join(dir, "index.html"), join(outDir, "index.html"));
console.log(`Built cue-site static assets into ${outDir}`);
