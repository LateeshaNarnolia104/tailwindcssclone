"use client";

import { useState } from "react";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      id: "starter",
      name: "Starter",
      monthly: "Free",
      yearly: "Free",
      features: ["Up to 1 project", "Core marketing sections", "Email support"],
      highlighted: false,
    },
    {
      id: "pro",
      name: "Pro",
      monthly: "₹499",
      yearly: "₹4,999",
      features: [
        "Unlimited projects and workspaces",
        "Full library of marketing & app sections",
        "Priority support and updates",
      ],
      highlighted: true,
    },
    {
      id: "team",
      name: "Team",
      monthly: "₹1,499",
      yearly: "₹14,499",
      features: [
        "Up to 10 seats",
        "Shared libraries & presets",
        "Dedicated success manager",
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="border-t border-slate-800 bg-slate-950/80">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-8 space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight">
            Start free, scale when you need to.
          </h2>
          <p className="text-slate-300 text-sm">
            Switch between monthly and yearly billing to see what fits your workflow.
          </p>

          <div className="inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900/70 px-2 py-1 text-xs text-slate-300">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-full px-3 py-1 transition ${
                !yearly ? "bg-slate-800 text-white" : ""
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`rounded-full px-3 py-1 transition ${
                yearly ? "bg-slate-800 text-white" : ""
              }`}
            >
              Yearly <span className="text-emerald-400">–2 months</span>
            </button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => {
            const price =
              plan.monthly === "Free"
                ? "Free"
                : yearly
                ? `${plan.yearly}`
                : `${plan.monthly}`;

            const period =
              plan.monthly === "Free" ? "" : yearly ? "/year" : "/month";

            if (plan.highlighted) {
              return (
                <div
                  key={plan.id}
                  className="relative rounded-2xl border border-transparent bg-gradient-to-b from-indigo-500/60 via-indigo-500/20 to-slate-900 p-[1px] shadow-xl shadow-indigo-500/30 transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="h-full rounded-2xl bg-slate-950/90 p-6">
                    <span className="mb-3 inline-flex rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                    <h3 className="mb-2 text-lg font-semibold">{plan.name}</h3>
                    <p className="mb-4 text-3xl font-bold">
                      {price}
                      {period && (
                        <span className="text-base font-normal text-slate-300">
                          {period}
                        </span>
                      )}
                    </p>
                    <ul className="mb-6 space-y-2 text-sm text-slate-300">
                      {plan.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="w-full rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-indigo-400 active:translate-y-0"
                    >
                      Upgrade to Pro
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={plan.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/20"
              >
                <h3 className="mb-2 text-lg font-semibold">{plan.name}</h3>
                <p className="mb-4 text-3xl font-bold">
                  {price}
                  {period && (
                    <span className="text-base font-normal text-slate-300">
                      {period}
                    </span>
                  )}
                </p>
                <ul className="mb-6 space-y-2 text-sm text-slate-300">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="w-full rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold transition hover:bg-slate-900"
                >
                  Get started
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
