// Server-side thumb scenes for the hero's "Or try:" row. Refined 96×64 mini
// scenes — soft gradients, layered shapes and the site's sample palette — so
// each reads as a real little picture, not a flat swatch. Plain React nodes —
// no "use client" here, so the page (a server component) can map labels onto
// them and hand the finished buttons down to the client actions row.
import type { ReactNode } from "react";
import type { SampleKind } from "./SampleScene";

export type HeroThumb = { kind: SampleKind; thumb: ReactNode };

/** Photo scene: the same palette as the tool's sample, at thumbnail scale. */
function PhotoThumb() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ht-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f8fd0" />
          <stop offset="1" stopColor="#a8def9" />
        </linearGradient>
        <linearGradient id="ht-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93c96e" />
          <stop offset="1" stopColor="#5f9e47" />
        </linearGradient>
        <radialGradient id="ht-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.45" stopColor="#ffd23f" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd23f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="96" height="36" fill="url(#ht-sky)" />
      <circle cx="74" cy="16" r="14" fill="url(#ht-sun)" />
      <circle cx="74" cy="16" r="6.5" fill="#ffd23f" />
      <ellipse cx="22" cy="37" rx="30" ry="12" fill="#3e8f5a" />
      <ellipse cx="62" cy="44" rx="38" ry="14" fill="#2e6b44" />
      <rect x="0" y="46" width="96" height="18" fill="url(#ht-ground)" />
      <ellipse cx="26" cy="47" rx="17" ry="2.6" fill="#000000" opacity="0.14" />
      <rect x="16" y="30" width="20" height="17" fill="#e8e2d6" />
      <rect x="30" y="31" width="6" height="16" fill="#000000" opacity="0.08" />
      <path d="M12 30 L26 19 L40 30 Z" fill="#b5442e" />
      <path d="M12 30 L26 19 L40 30 L26 26 Z" fill="#000000" opacity="0.12" />
      <rect x="22" y="37" width="7" height="10" rx="1" fill="#4a3a2a" />
      <ellipse cx="66" cy="48" rx="10" ry="2.2" fill="#000000" opacity="0.14" />
      <rect x="64" y="34" width="4" height="14" rx="1.4" fill="#6b4a2e" />
      <circle cx="66" cy="30" r="8" fill="#2f7a4f" />
      <circle cx="61" cy="34" r="5" fill="#3a8f5c" />
    </svg>
  );
}

/** Line art: crisp strokes on a deep surface, the flip story in one glance. */
function LineThumb() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ht-line-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3038" />
          <stop offset="1" stopColor="#1b1e24" />
        </linearGradient>
      </defs>
      <rect width="96" height="64" fill="url(#ht-line-bg)" />
      <g fill="none" stroke="#f2f3f5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="74" cy="17" r="8" />
        <path d="M8 48 L28 30 L42 42 L58 24 L74 40 L88 32" />
        <path d="M8 48 H88" />
        <path d="M18 14 q3 -4 6 0 M28 11 q3 -4 6 0" />
      </g>
      <path d="M8 48 L28 30 L42 42 L58 24 L74 40 L88 32 L88 34 L74 42 L58 26 L42 44 L28 32 L8 50 Z" fill="#f2f3f5" opacity="0.12" />
    </svg>
  );
}

/** Mono scene: a night gradient with a moon and layered ridges. */
function MonoThumb() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ht-mono-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#111318" />
          <stop offset="1" stopColor="#33373f" />
        </linearGradient>
        <radialGradient id="ht-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.4" stopColor="#f5f5f2" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f5f5f2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="96" height="44" fill="url(#ht-mono-sky)" />
      <circle cx="72" cy="16" r="12" fill="url(#ht-moon)" />
      <circle cx="72" cy="16" r="6" fill="#f5f5f2" />
      <path d="M0 34 Q24 24 48 32 T96 28 V64 H0 Z" fill="#4c4c4c" />
      <path d="M0 44 Q30 36 58 44 T96 40 V64 H0 Z" fill="#7f7f7f" />
      <rect x="0" y="54" width="96" height="10" fill="#b8b8b4" />
    </svg>
  );
}

export const heroThumbKinds: HeroThumb[] = [
  { kind: "photo", thumb: <PhotoThumb /> },
  { kind: "line", thumb: <LineThumb /> },
  { kind: "mono", thumb: <MonoThumb /> },
];
