import type { SampleKind } from "../components/native/SampleScene";

/** The bundled sample asset for a kind: the original photo, or the same
 * photo inverted by the site's own pipeline (255 − RGB, alpha untouched).
 * Plain module (no "use client") so server components can build <img> srcs
 * and client code can fetch the same path. */
export function sampleImagePath(kind: SampleKind, inverted = false): string {
  const name = kind === "photo-jpg" ? "photo" : kind;
  const ext = name === "line" || name === "mono" ? "png" : "jpg";
  return `/samples/${name}${inverted ? "-inverted" : ""}.${ext}`;
}
