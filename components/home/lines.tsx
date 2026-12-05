import type { CSSProperties, ReactNode } from "react";

/** Renders heading lines inside masks so motion.css can slide each one up in turn. */
export function Lines({ children }: { children: ReactNode[] }) {
  return children.map((line, i) => (
    <span className="m-line" key={i}>
      <span className="m-in" style={{ "--i": i } as CSSProperties}>{line}</span>
    </span>
  ));
}

/** Delay, in ms, for a piece that follows others in the same block. */
export const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;
