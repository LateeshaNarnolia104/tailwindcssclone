export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-slate-800 bg-slate-950">
      <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-[2fr,3fr] items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight">
            Trusted by busy builders.
          </h2>
          <p className="text-sm text-slate-300">
            From solo hackers to small teams, SpeedWind cuts UI build time so
            you can focus on shipping features instead of wrestling with CSS.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-indigo-500/70 bg-slate-900/80 p-5 shadow-lg shadow-indigo-500/25">
            <p className="mb-4 text-sm text-slate-100">
              “I stopped fighting with CSS files. With SpeedWind, I sketch
              layouts in JSX and the design just falls into place.”
            </p>
            <p className="text-sm font-semibold text-white">
              Aarav • Frontend dev
            </p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <p className="mb-4 text-sm text-slate-200">
              “Going from idea to polished landing page now feels like
              copy‑pasting building blocks instead of rebuilding the same
              components again and again.”
            </p>
            <p className="text-sm font-semibold text-white">
              Sara • Product engineer
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
