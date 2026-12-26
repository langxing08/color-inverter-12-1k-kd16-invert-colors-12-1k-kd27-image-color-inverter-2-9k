import type { ReactNode } from "react";
import { sampleImagePath } from "../../lib/sample-assets";
import type { SampleKind } from "./SampleScene";

export type HeroThumb = { kind: SampleKind; thumb: ReactNode };

/** Photo thumbnail: the bundled sample asset itself, the exact image an
 * example card shows and the tool loads — same file, no redrawing. */
function PhotoThumb({ kind, alpha }: { kind: SampleKind; alpha?: boolean }) {
  return (
    <img
      src={sampleImagePath(kind)}
      width={88}
      height={56}
      loading="lazy"
      alt=""
      aria-hidden="true"
      className={alpha ? "ci-thumb-alpha" : undefined}
    />
  );
}

export const heroThumbKinds: HeroThumb[] = [
  { kind: "photo", thumb: <PhotoThumb kind="photo" /> },
  { kind: "line", thumb: <PhotoThumb kind="line" alpha /> },
  { kind: "mono", thumb: <PhotoThumb kind="mono" /> },
];
