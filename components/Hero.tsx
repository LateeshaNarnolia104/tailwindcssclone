export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      {/* glow blob */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl">
        <div className="h-64 w-[36rem] bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 opacity-40" />
      </div>

      <div className="container mx-auto flex flex-col items-center gap-10 px-4 py-20 text-center md:flex-row md:text-left">
        <div className="md:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-medium">Now launching SpeedWind v2</span>
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Build custom UIs
            <span className="block bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              without writing CSS from scratch.
            </span>
          </h1>
          <p className="max-w-xl text-balance text-slate-300">
            SpeedWind is a utility‑first toolkit for React and Next.js that lets
            you design modern, responsive interfaces directly in your markup
            using small, composable classes.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
            <button className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400">
              Get started for free
            </button>
            <button className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-slate-500">
              View components
            </button>
          </div>
          <p className="text-xs text-slate-400">
            Utility‑first styling • Responsive breakpoints • Fully customizable
            design tokens
          </p>
        </div>

        <div className="md:w-1/2">
          <div className="relative rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-indigo-500/20">
            <div className="mb-4 flex items-center gap-2 text-slate-500">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              <span className="ml-auto rounded-full bg-slate-800 px-2 py-0.5 text-[10px]">
                app/page.tsx
              </span>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-slate-950/80 p-4 text-left text-xs leading-relaxed text-slate-100">
{`<section className="bg-slate-950 text-slate-100">
  <h1 className="text-4xl font-bold">
    Build with SpeedWind
  </h1>
  <p className="text-slate-400">
    Drop in sections, ship faster.
  </p>
</section>`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
