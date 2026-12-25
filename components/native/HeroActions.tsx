"use client";

// The hero's sample thumbnails. Each one hands the event to the tool, which
// loads that sample scene into its own flow — one entry; the tool's own
// state machine decides what happens next. The tool area itself holds the
// single prominent "Choose image" button, so the hero repeats no action.
import type { ReactNode } from "react";
import type { SampleKind } from "./SampleScene";

export type HeroActionsProps = {
  orTry: string;
  kinds: { kind: SampleKind; label: string; thumb: ReactNode }[];
};

export function HeroActions({ orTry, kinds }: HeroActionsProps) {
  const tryKind = (kind: SampleKind) =>
    window.dispatchEvent(new CustomEvent("ci:sample", { detail: { kind } }));
  return (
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
  );
}
