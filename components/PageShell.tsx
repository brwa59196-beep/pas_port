import type { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <main className="mx-auto min-h-screen max-w-7xl px-5 py-8">
        {children}
      </main>
    </>
  );
}
