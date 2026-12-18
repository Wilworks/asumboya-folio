import type { ReactNode } from "react";

/** A note in the right margin on wide screens; a small aside in the text on narrow ones. */
export function Sidenote({ children }: { children: ReactNode }) {
  return <aside className="sidenote">{children}</aside>;
}
