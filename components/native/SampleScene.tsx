"use client";
// The tool's sample, drawn in code: one flat-color scene rendered as SVG for
// the page's sample pair and as canvas pixels for the real run, so what the
// page shows as "sample" and what the pipeline produces from "Try a sample"
// are the same shapes and colors. Inversion is the same math the tool runs:
// 255 minus the value, channel by channel, alpha untouched.

import type { ReactNode } from "react";

export const SAMPLE_W = 320;
export const SAMPLE_H = 200;

export const SCENE = {
  sky: "#4d9fdb",
  skyHi: "#a8def9",
  sun: "#ffd23f",
  hillFar: "#3e8f5a",
  hillNear: "#2e6b44",
  ground: "#79b356",
  groundHi: "#93c96e",
  wall: "#e8e2d6",
  roof: "#b5442e",
  trunk: "#6b4a2e",
  crown: "#2f7a4f",
  door: "#4a3a2a",
} as const;

type SceneColors = Record<keyof typeof SCENE, string>;

export function invertHex(hex: string): string {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((at) => 255 - parseInt(value.slice(at, at + 2), 16));
  return `#${channels.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

export function invertedScene(): SceneColors {
  const out = {} as SceneColors;
  for (const key of Object.keys(SCENE) as Array<keyof typeof SCENE>) out[key] = invertHex(SCENE[key]);
  return out;
}

/** The scene as canvas drawing commands, at `scale` (2 → 640×400 sample file). */
export function drawScene(ctx: CanvasRenderingContext2D, scale = 1): void {
  const c = SCENE;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 112);
  skyGrad.addColorStop(0, c.sky);
  skyGrad.addColorStop(1, c.skyHi);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, SAMPLE_W, 112);
  ctx.globalAlpha = 0.32;
  ctx.fillStyle = c.sun;
  ctx.beginPath();
  ctx.arc(250, 58, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(250, 58, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.hillFar;
  ctx.beginPath();
  ctx.ellipse(90, 122, 122, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.hillNear;
  ctx.beginPath();
  ctx.ellipse(240, 152, 150, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  const groundGrad = ctx.createLinearGradient(0, 150, 0, 200);
  groundGrad.addColorStop(0, c.groundHi);
  groundGrad.addColorStop(1, c.ground);
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 150, SAMPLE_W, 50);
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.ellipse(86, 152, 52, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(205, 153, 30, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = c.wall;
  ctx.fillRect(52, 104, 64, 46);
  ctx.fillStyle = c.roof;
  ctx.beginPath();
  ctx.moveTo(42, 104);
  ctx.lineTo(84, 72);
  ctx.lineTo(126, 104);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = c.door;
  ctx.fillRect(76, 122, 16, 28);
  ctx.fillStyle = c.trunk;
  ctx.fillRect(200, 118, 10, 34);
  ctx.fillStyle = c.crown;
  ctx.beginPath();
  ctx.arc(210, 104, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(194, 110, 13, 0, Math.PI * 2);
  ctx.fill();
}

/** The same scene as SVG, normal or inverted, for the page's sample pair. */
export function SampleSceneSvg({ inverted = false, label }: { inverted?: boolean; label: string }) {
  const c = (inverted ? invertedScene() : SCENE) as SceneColors;
  const uid = inverted ? "inv" : "orig";
  return (
    <svg viewBox={`0 0 ${SAMPLE_W} ${SAMPLE_H}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.sky} />
          <stop offset="1" stopColor={c.skyHi} />
        </linearGradient>
        <linearGradient id={`ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.groundHi} />
          <stop offset="1" stopColor={c.ground} />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.45" stopColor={c.sun} stopOpacity="0.85" />
          <stop offset="1" stopColor={c.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width={SAMPLE_W} height="112" fill={`url(#sky-${uid})`} />
      <circle cx="250" cy="58" r="42" fill={`url(#glow-${uid})`} />
      <circle cx="250" cy="58" r="24" fill={c.sun} />
      <ellipse cx="90" cy="122" rx="122" ry="50" fill={c.hillFar} />
      <ellipse cx="240" cy="152" rx="150" ry="60" fill={c.hillNear} />
      <rect x="0" y="150" width={SAMPLE_W} height="50" fill={`url(#ground-${uid})`} />
      <ellipse cx="86" cy="152" rx="52" ry="7" fill="#000000" opacity="0.14" />
      <ellipse cx="205" cy="153" rx="30" ry="6" fill="#000000" opacity="0.14" />
      <rect x="52" y="104" width="64" height="46" fill={c.wall} />
      <rect x="98" y="104" width="18" height="46" fill="#000000" opacity="0.08" />
      <path d="M42 104 L84 72 L126 104 Z" fill={c.roof} />
      <path d="M42 104 L84 72 L126 104 L84 92 Z" fill="#000000" opacity="0.12" />
      <rect x="76" y="122" width="16" height="28" rx="1.5" fill={c.door} />
      <rect x="200" y="118" width="10" height="34" rx="2" fill={c.trunk} />
      <circle cx="210" cy="104" r="18" fill={c.crown} />
      <circle cx="194" cy="110" r="13" fill={c.crown} opacity="0.85" />
    </svg>
  );
}

/** Six colors and their exact opposites: the how-it-works figure, drawn from real inversions. */
const PAIRS = ["#ffffff", "#38d5de", "#3866de", "#ffd23f", "#ff7a1a", "#34c759"];

export function SwatchPairs({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 320 112" role="img" aria-label={label}>
      {PAIRS.map((color, index) => {
        const x = 8 + index * 52;
        return (
          <g key={color}>
            <rect x={x} y={8} width={44} height={44} rx={9} fill={color} />
            <rect x={x} y={60} width={44} height={44} rx={9} fill={invertHex(color)} />
          </g>
        );
      })}
    </svg>
  );
}

/** Line art on paper: the strokes flip, and the paper flips to its opposite. */
const LINE = "#161616";
const LINE_PAPER = "#f2efe9";

export function LineArtSvg({ inverted = false, label }: { inverted?: boolean; label: string }) {
  const stroke = inverted ? invertHex(LINE) : LINE;
  const paper = inverted ? invertHex(LINE_PAPER) : LINE_PAPER;
  return (
    <svg viewBox={`0 0 ${SAMPLE_W} ${SAMPLE_H}`} role="img" aria-label={label}>
      <rect x="0" y="0" width={SAMPLE_W} height={SAMPLE_H} fill={paper} />
      <g fill="none" stroke={stroke} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="248" cy="52" r="24" />
        <path d="M14 154 L96 84 L146 128 L198 70 L252 128 L306 94" />
        <path d="M14 154 H306" />
        <path d="M64 44 q9 -11 18 0 M92 36 q9 -11 18 0" />
      </g>
    </svg>
  );
}

/** A monochrome scene: light and dark are the whole story, so the flip swaps them. */
const MONO = {
  sky: "#1d1d1f",
  moon: "#f5f5f2",
  ridgeFar: "#4c4c4c",
  ridgeNear: "#7f7f7f",
  shore: "#b8b8b4",
} as const;

export function MonoSceneSvg({ inverted = false, label }: { inverted?: boolean; label: string }) {
  const c = (key: keyof typeof MONO) => (inverted ? invertHex(MONO[key]) : MONO[key]);
  return (
    <svg viewBox={`0 0 ${SAMPLE_W} ${SAMPLE_H}`} role="img" aria-label={label}>
      <rect x="0" y="0" width={SAMPLE_W} height="112" fill={c("sky")} />
      <circle cx="244" cy="52" r="22" fill={c("moon")} />
      <path d="M0 130 Q78 96 158 122 T320 112 V200 H0 Z" fill={c("ridgeFar")} />
      <path d="M0 160 Q88 132 178 154 T320 146 V200 H0 Z" fill={c("ridgeNear")} />
      <rect x="0" y="176" width={SAMPLE_W} height="24" fill={c("shore")} />
    </svg>
  );
}

/** Canvas versions of the line-art and mono scenes, so the tool can load each example as its sample. */
function drawLineArt(ctx: CanvasRenderingContext2D, scale = 1): void {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.fillStyle = LINE_PAPER;
  ctx.fillRect(0, 0, SAMPLE_W, SAMPLE_H);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.arc(248, 52, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, 154);
  ctx.lineTo(96, 84);
  ctx.lineTo(146, 128);
  ctx.lineTo(198, 70);
  ctx.lineTo(252, 128);
  ctx.lineTo(306, 94);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, 154);
  ctx.lineTo(306, 154);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(64, 44);
  ctx.quadraticCurveTo(73, 33, 82, 44);
  ctx.moveTo(92, 36);
  ctx.quadraticCurveTo(101, 25, 110, 36);
  ctx.stroke();
  ctx.restore();
}

function drawMonoScene(ctx: CanvasRenderingContext2D, scale = 1): void {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.fillStyle = MONO.sky;
  ctx.fillRect(0, 0, SAMPLE_W, 112);
  ctx.fillStyle = MONO.moon;
  ctx.beginPath();
  ctx.arc(244, 52, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = MONO.ridgeFar;
  ctx.beginPath();
  ctx.moveTo(0, 130);
  ctx.quadraticCurveTo(78, 96, 158, 122);
  ctx.quadraticCurveTo(238, 148, 320, 112);
  ctx.lineTo(320, 200);
  ctx.lineTo(0, 200);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = MONO.ridgeNear;
  ctx.beginPath();
  ctx.moveTo(0, 160);
  ctx.quadraticCurveTo(88, 132, 178, 154);
  ctx.quadraticCurveTo(268, 176, 320, 146);
  ctx.lineTo(320, 200);
  ctx.lineTo(0, 200);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = MONO.shore;
  ctx.fillRect(0, 176, SAMPLE_W, 24);
  ctx.restore();
}

export function drawSampleScene(ctx: CanvasRenderingContext2D, scale = 1, kind: SampleKind = "photo"): void {
  if (kind === "line") return drawLineArt(ctx, scale);
  if (kind === "mono") return drawMonoScene(ctx, scale);
  return drawScene(ctx, scale);
}

/** The three example scenes, by name; each can be loaded into the tool as its sample. */
export type SampleKind = "photo" | "photo-jpg" | "line" | "mono";

export type ExampleCardsLabels = {
  photoEyebrow: string;
  photoTitle: string;
  photoBody: string;
  photoSpec: string;
  lineEyebrow: string;
  lineTitle: string;
  lineBody: string;
  lineSpec: string;
  monoEyebrow: string;
  monoTitle: string;
  monoBody: string;
  monoSpec: string;
  before: string;
  after: string;
  try: string;
};

/** A quiet divider arrow between a pair's original and inverted mini-cards. */
function PairArrow() {
  return (
    <span className="ci-pair-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="presentation" focusable="false">
        <path
          d="M4 12h14m-5-5 5 5-5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/** A card's before/after pair is itself the control: clicking it (or pressing
 * Enter on it) loads that exact sample into the tool — no separate button. */
function PickPair({
  kind,
  label,
  children,
}: {
  kind: SampleKind;
  label: string;
  children: ReactNode;
}) {
  const pick = () =>
    window.dispatchEvent(new CustomEvent("ci:sample", { detail: { kind } }));
  return (
    <div
      className="ci-example-pair ci-card-pick"
      role="button"
      tabIndex={0}
      aria-label={label}
      data-shipsite-sample=""
      onClick={pick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          pick();
        }
      }}
    >
      {children}
    </div>
  );
}

/** The examples under the tool: three editorial cards; each card's pair image is clickable and loads its sample. */
export function ExampleCards({ labels }: { labels: ExampleCardsLabels }) {
  return (
    <div className="ci-cards" data-shipsite-sample="">
      <article className="ci-card-ex">
        <p className="ci-card-eyebrow">{labels.photoEyebrow}</p>
        <h3>{labels.photoTitle}</h3>
        <p className="ci-card-body">{labels.photoBody}</p>
        <PickPair kind="photo" label={labels.try}>
          <figure className="ci-pair-card">
            <SampleSceneSvg label={labels.before} />
          </figure>
          <PairArrow />
          <figure className="ci-pair-card">
            <SampleSceneSvg inverted label={labels.after} />
          </figure>
        </PickPair>
        <p className="ci-card-spec">{labels.photoSpec}</p>
      </article>
      <article className="ci-card-ex">
        <p className="ci-card-eyebrow">{labels.lineEyebrow}</p>
        <h3>{labels.lineTitle}</h3>
        <p className="ci-card-body">{labels.lineBody}</p>
        <PickPair kind="line" label={labels.try}>
          <figure className="ci-pair-card">
            <LineArtSvg label={labels.before} />
          </figure>
          <PairArrow />
          <figure className="ci-pair-card">
            <LineArtSvg inverted label={labels.after} />
          </figure>
        </PickPair>
        <p className="ci-card-spec">{labels.lineSpec}</p>
      </article>
      <article className="ci-card-ex">
        <p className="ci-card-eyebrow">{labels.monoEyebrow}</p>
        <h3>{labels.monoTitle}</h3>
        <p className="ci-card-body">{labels.monoBody}</p>
        <PickPair kind="mono" label={labels.try}>
          <figure className="ci-pair-card">
            <MonoSceneSvg label={labels.before} />
          </figure>
          <PairArrow />
          <figure className="ci-pair-card">
            <MonoSceneSvg inverted label={labels.after} />
          </figure>
        </PickPair>
        <p className="ci-card-spec">{labels.monoSpec}</p>
      </article>
    </div>
  );
}

/** The sample pair under the tool: original beside inverted, and a way to try that exact sample. */
export function SamplePair({
  labels,
  sampleKind,
}: {
  labels: { caption: string; before: string; after: string; use: string };
  /** Which sample clicking the pair loads (a JPG kind encodes a real JPG); default is the photo PNG. */
  sampleKind?: SampleKind;
}) {
  const use = () =>
    window.dispatchEvent(new CustomEvent("ci:sample", { detail: sampleKind ? { kind: sampleKind } : undefined }));
  return (
    <div className="ci-sample" data-shipsite-sample="">
      <p className="ci-sample-note">{labels.caption}</p>
      <div
        className="ci-sample-grid ci-card-pick"
        role="button"
        tabIndex={0}
        aria-label={labels.use}
        onClick={use}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            use();
          }
        }}
      >
        <figure className="ci-sample-fig">
          <SampleSceneSvg label={labels.before} />
          <figcaption>{labels.before}</figcaption>
        </figure>
        <figure className="ci-sample-fig">
          <SampleSceneSvg inverted label={labels.after} />
          <figcaption>{labels.after}</figcaption>
        </figure>
      </div>
    </div>
  );
}
