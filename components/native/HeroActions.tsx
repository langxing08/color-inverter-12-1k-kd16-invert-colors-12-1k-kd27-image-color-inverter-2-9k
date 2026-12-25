"use client";

// The hero's two ways to start: the large choose button and the small sample
// thumbnails. Both only hand the event to the tool below — one entry, the
// tool's own state machine decides what happens next.
import type { ReactNode } from "react";
import type { SampleKind } from "./SampleScene";

export type HeroActionsProps = {
  choose: string;
  orTry: string;
  kinds: { kind: SampleKind; label: string; thumb: ReactNode }[];
};

export function HeroActions({ choose, orTry, kinds }: HeroActionsProps) {
  const start = () => window.dispatchEvent(new CustomEvent("ci:choose"));
  const tryKind = (kind: SampleKind) =>
    window.dispatchEvent(new CustomEvent("ci:sample", { detail: { kind } }));
  return (
    <>
      <button type="button" className="ss-primary ci-choose" onClick={start}>
        {choose}
      </button>
      <div className="ci-try">
        <span>{orTry}</span>
        {kinds.map((entry) => (
          <button
            key={entry.kind}
            type="button"
            className="ci-thumb"
            aria-label={entry.label}
            title={entry.label}
            onClick={() => tryKind(entry.kind)}
          >
            {entry.thumb}
          </button>
        ))}
      </div>
    </>
  );
}


