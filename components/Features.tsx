const features = [
  {
    title: "Utility‑first building blocks",
    body: "Skip heavy component kits. Compose layouts from focused utilities for spacing, color, typography, flex, grid, and more.",
  },
  {
    title: "Responsive out of the box",
    body: "Use intuitive breakpoint prefixes to adapt your UI from mobile to desktop without juggling custom media queries.",
  },
  {
    title: "Designed to be customized",
    body: "Tune your palette, typography, and spacing scale in a single config file and generate a framework that fits your product.",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-slate-800 bg-slate-950/90">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight">Why SpeedWind?</h2>
          <p className="text-sm text-slate-300">
            Opinionated defaults inspired by utility‑first frameworks, tuned for
            rapid UI development.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
            >
              <div className="pointer-events-none absolute inset-px rounded-2xl bg-gradient-to-tr from-indigo-500/20 via-sky-500/10 to-emerald-400/10 opacity-0 transition group-hover:opacity-100" />
              <div className="relative space-y-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-indigo-300">
                  ★
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-slate-300">{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
