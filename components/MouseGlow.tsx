"use client";

import { useEffect, useState } from "react";

type Pos = { x: number; y: number };

export default function MouseGlow() {
  const [pos, setPos] = useState<Pos | null>(null);

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      // debug
      console.log("move", e.clientX, e.clientY);
      setPos({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  if (!pos) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div
        className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/70 blur-2xl"
        style={{ left: pos.x, top: pos.y }}
      />
    </div>
  );
}
