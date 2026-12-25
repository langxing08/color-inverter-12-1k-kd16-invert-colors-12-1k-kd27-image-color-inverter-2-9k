// Server-side thumb scenes for the hero's "Or try:" row. Plain React nodes —
// no "use client" here, so the page (a server component) can map labels onto
// them and hand the finished buttons down to the client actions row.
import type { ReactNode } from "react";
import type { SampleKind } from "./SampleScene";

export type HeroThumb = { kind: SampleKind; thumb: ReactNode };

export const heroThumbKinds: HeroThumb[] = [
  {
    kind: "photo",
    thumb: (
      <svg viewBox="0 0 32 20" aria-hidden="true" focusable="false">
        <rect width="32" height="20" fill="#7ab8f5" />
        <circle cx="23" cy="6" r="3.4" fill="#ffd166" />
        <path d="M0 14 L9 8 L15 13 L21 9 L32 15 L32 20 L0 20 Z" fill="#3a7d44" />
      </svg>
    ),
  },
  {
    kind: "line",
    thumb: (
      <svg viewBox="0 0 32 20" aria-hidden="true" focusable="false">
        <rect width="32" height="20" fill="#2c3038" />
        <path
          d="M6 16 L6 6 L13 12 L16 4 L20 12 L26 6 L26 16"
          fill="none"
          stroke="#f2f3f5"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    kind: "mono",
    thumb: (
      <svg viewBox="0 0 32 20" aria-hidden="true" focusable="false">
        <rect width="32" height="20" fill="#111318" />
        <rect x="4" y="4" width="5" height="12" fill="#f2f3f5" />
        <rect x="11" y="7" width="5" height="9" fill="#9aa2ad" />
        <rect x="18" y="10" width="5" height="6" fill="#4a505a" />
        <rect x="25" y="4" width="4" height="12" fill="#6b7280" />
      </svg>
    ),
  },
];
