// app/layout.tsx
import type { ReactNode } from "react";
import "./globals.css";
import MouseGlow from "@/components/MouseGlow";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <MouseGlow />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
