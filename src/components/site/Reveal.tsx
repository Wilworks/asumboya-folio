import type { ReactNode } from "react";

/** Kept for compatibility: content is always shown, no animation. */
export function Reveal({ children }: { children: ReactNode; delay?: number }) {
  return <>{children}</>;
}

export function LoadBar() {
  return null;
}
