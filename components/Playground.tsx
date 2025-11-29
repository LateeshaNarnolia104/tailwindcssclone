"use client";

import { useState, useMemo } from "react";

const initialHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SpeedWind</title>
    <link rel="stylesheet" href="/build.css" />
  </head>
  <body class="bg-slate-950 text-slate-100">
    <button class="flex items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-indigo-400">
      Click me
    </button>
  </body>
</html>`;

export default function Playground() {
  const [html, setHtml] = useState(initialHtml);

  const classes = useMemo(() => extractClassList(html), [html]);

  return (
    <section className="border-t border-slate-800 bg-slate-950" id="playground">
      <div className="container mx-auto px-4 py-16 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            Live playground
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Type utilities, see what gets generated.
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl">
            Edit the markup on the left. SpeedWind instantly scans for{" "}
            <span className="font-mono text-xs bg-slate-900 px-1 py-0.5 rounded">
              class=""
            </span>{" "}
            attributes and previews the utility classes it would ship in your
            CSS bundle.
          </p>
        </div>

        <div className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          {/* Left: HTML editor */}
          <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/80">
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
              <span className="font-medium text-slate-200">index.html</span>
              <span className="ml-auto rounded-full bg-slate-900 px-2 py-0.5 text-[10px]">
                HTML
              </span>
            </div>
            <textarea
              className="min-h-[260px] w-full resize-none bg-transparent p-4 font-mono text-xs leading-relaxed text-slate-100 focus:outline-none"
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              spellCheck={false}
            />
          </div>

          {/* Right: dynamic CSS + class list */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/80">
              <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
                <span className="font-medium text-slate-200">build.css</span>
                <span className="ml-auto rounded-full bg-slate-900 px-2 py-0.5 text-[10px]">
                  CSS preview
                </span>
              </div>
              <pre className="min-h-[180px] w-full overflow-auto bg-transparent p-4 font-mono text-xs leading-relaxed text-slate-100">
{`@layer utilities {
/* Detected utility classes (${classes.length}) */

${classes.map((cls) => `.${cls} { /* … */ }`).join("\n")}
}`}
              </pre>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs text-slate-300">
              <div className="mb-2 flex items-center justify-between">
                <p className="font-medium text-slate-200">
                  Active utilities
                </p>
                <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px]">
                  {classes.length} class{classes.length === 1 ? "" : "es"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {classes.length === 0 ? (
                  <span className="text-slate-500">
                    Start typing Tailwind classes inside{" "}
                    <span className="font-mono">class=""</span> to see them here.
                  </span>
                ) : (
                  classes.map((cls) => (
                    <span
                      key={cls}
                      className="rounded-full bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-100 transition hover:bg-indigo-500 hover:text-slate-950"
                    >
                      {cls}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// helper
function extractClassList(source: string): string[] {
  const regex = /class="([^"]+)"/g;
  const classes = new Set<string>();

  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    match[1]
      .split(/\s+/)
      .filter(Boolean)
      .forEach((cls) => classes.add(cls));
  }

  return Array.from(classes).sort();
}
