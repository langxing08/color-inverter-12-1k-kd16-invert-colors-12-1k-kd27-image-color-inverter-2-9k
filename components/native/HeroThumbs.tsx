import type { ReactNode } from "react";
import { sampleImagePath } from "../../lib/sample-assets";
import type { SampleKind } from "./SampleScene";

export type HeroThumb = { kind: SampleKind; thumb: ReactNode };

/** Photo thumbnail: the bundled sample asset itself, the exact image an
 * example card shows and the tool loads — same file, no redrawing. */
function PhotoThumb({ kind }: { kind: SampleKind }) {
  return (
    <img
      src={sampleImagePath(kind)}
      width={192}
      height={128}
      loading="lazy"
      alt=""
      aria-hidden="true"
    />
  );
}

export const heroThumbKinds: HeroThumb[] = [
  { kind: "photo", thumb: <PhotoThumb kind="photo" /> },
  { kind: "line", thumb: <PhotoThumb kind="line" /> },
  { kind: "mono", thumb: <PhotoThumb kind="mono" /> },
];
