"use client";

import { useEffect, useState } from "react";

const sectionIds = ["hero", "features", "testimonials", "pricing"];

function linkClass(active: string, id: string) {
  return `text-sm transition-colors ${
    active === id ? "text-white" : "text-slate-300"
  } hover:text-white`;
}

export default function Navbar() {
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { threshold: 0.4 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-xl bg-gradient-to-tr from-indigo-500 via-sky-400 to-emerald-400" />
          <span className="text-lg font-semibold tracking-tight">SpeedWind</span>
        </div>
        <div className="hidden gap-6 md:flex">
          <a href="#features" className={linkClass(active, "features")}>
            Features
          </a>
          <a href="#testimonials" className={linkClass(active, "testimonials")}>
            Testimonials
          </a>
          <a href="#pricing" className={linkClass(active, "pricing")}>
            Plus
          </a>
        </div>
      </nav>
    </header>
  );
}
