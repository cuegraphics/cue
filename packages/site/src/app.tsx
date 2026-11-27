import { createRoot } from "react-dom/client";

const ARCHITECTURE_PILLARS = [
  {
    title: "Clock first, not component tree",
    body: "Video is a deterministic clock, a timeline, and a rendering pipeline. UI frameworks plug into cue rather than owning playback and seeking.",
  },
  {
    title: "Any UI layer — or none at all",
    body: "Drive the same timeline from React, Vue, HTMX, vanilla JavaScript, or a headless render worker without rewriting your video model.",
  },
  {
    title: "Built for real web video apps",
    body: "Designed from the timeline out for smooth scrubbing, live composition, and frame-accurate rendering without framework workarounds.",
  },
] as const;

const PACKAGES = [
  { name: "@cuegraphics/core", role: "Framework-agnostic clock, timeline, and rendering engine" },
  { name: "@cuegraphics/react", role: "Thin React bindings over core" },
  { name: "@cuegraphics/vue", role: "Thin Vue bindings (planned)" },
] as const;

function App() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <header className="flex items-baseline justify-between border-b border-rule pb-6">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-lg font-semibold tracking-tight text-ink">cue</span>
          <span className="font-mono text-xs text-muted">cue.graphics</span>
        </div>
        <nav aria-label="Primary" className="flex items-center gap-5 text-sm text-body">
          <a href="https://github.com/cuegraphics/cue">GitHub</a>
          <a href="https://www.npmjs.com/org/cuegraphics">npm</a>
        </nav>
      </header>

      <main className="space-y-12 py-12">
        <section className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-clay">
            In development · MIT
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Video on the web belongs to JavaScript, not a UI framework.
          </h1>
          <p className="text-lg text-body">
            <strong>cue</strong> is a standalone JavaScript library for composing, playing, and
            rendering video on the web — built so React, Vue, HTMX, or any UI plugs into video,
            instead of trapping video inside a UI framework.
          </p>
        </section>

        <section className="space-y-6 border-t border-rule pt-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Principles</h2>
          <dl className="space-y-6">
            {ARCHITECTURE_PILLARS.map((item) => (
              <div key={item.title} className="space-y-1">
                <dt className="font-medium text-ink">{item.title}</dt>
                <dd className="m-0 text-sm text-body">{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-4 border-t border-rule pt-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Packages</h2>
          <ul className="m-0 list-none space-y-2 p-0 text-sm">
            {PACKAGES.map((pkg) => (
              <li
                key={pkg.name}
                className="flex flex-col justify-between gap-1 border-b border-rule/60 py-2 sm:flex-row sm:items-baseline"
              >
                <code className="font-mono text-ink">{pkg.name}</code>
                <span className="text-muted">{pkg.role}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex items-center justify-between border-t border-rule pt-6 text-xs text-muted">
        <span>cue.graphics</span>
        <a href="https://github.com/cuegraphics/cue">github.com/cuegraphics/cue</a>
      </footer>
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
