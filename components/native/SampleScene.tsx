"use client";
// The tool's sample, drawn in code: one flat-color scene rendered as SVG for
// the page's sample pair and as canvas pixels for the real run, so what the
// page shows as "sample" and what the pipeline produces from "Try a sample"
// are the same shapes and colors. Inversion is the same math the tool runs:
// 255 minus the value, channel by channel, alpha untouched.

export const SAMPLE_W = 320;
export const SAMPLE_H = 200;

export const SCENE = {
  sky: "#4d9fdb",
  sun: "#ffd23f",
  hillFar: "#3e8f5a",
  hillNear: "#2e6b44",
  ground: "#79b356",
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
  ctx.fillStyle = c.sky;
  ctx.fillRect(0, 0, SAMPLE_W, 110);
  ctx.fillStyle = c.sun;
  ctx.beginPath();
  ctx.arc(250, 58, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.hillFar;
  ctx.beginPath();
  ctx.ellipse(90, 122, 122, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.hillNear;
  ctx.beginPath();
  ctx.ellipse(240, 152, 150, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.ground;
  ctx.fillRect(0, 150, SAMPLE_W, 50);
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
  ctx.arc(205, 106, 21, 0, Math.PI * 2);
  ctx.fill();
}

/** The same scene as SVG, normal or inverted, for the page's sample pair. */
export function SampleSceneSvg({ inverted = false, label }: { inverted?: boolean; label: string }) {
  const c = (inverted ? invertedScene() : SCENE) as SceneColors;
  return (
    <svg viewBox={`0 0 ${SAMPLE_W} ${SAMPLE_H}`} role="img" aria-label={label}>
      <rect x="0" y="0" width={SAMPLE_W} height="110" fill={c.sky} />
      <circle cx="250" cy="58" r="26" fill={c.sun} />
      <ellipse cx="90" cy="122" rx="122" ry="50" fill={c.hillFar} />
      <ellipse cx="240" cy="152" rx="150" ry="60" fill={c.hillNear} />
      <rect x="0" y="150" width={SAMPLE_W} height="50" fill={c.ground} />
      <rect x="52" y="104" width="64" height="46" fill={c.wall} />
      <path d="M42 104 L84 72 L126 104 Z" fill={c.roof} />
      <rect x="76" y="122" width="16" height="28" fill={c.door} />
      <rect x="200" y="118" width="10" height="34" fill={c.trunk} />
      <circle cx="205" cy="106" r="21" fill={c.crown} />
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

/** Line art on a transparent background: the strokes flip, the clear parts stay clear. */
const LINE = "#161616";

export function LineArtSvg({ inverted = false, label }: { inverted?: boolean; label: string }) {
  const stroke = inverted ? invertHex(LINE) : LINE;
  return (
    <svg viewBox={`0 0 ${SAMPLE_W} ${SAMPLE_H}`} role="img" aria-label={label}>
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
export type SampleKind = "photo" | "line" | "mono";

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

/** The examples under the tool: three editorial cards, each with its own way to try that exact sample. */
export function ExampleCards({ labels }: { labels: ExampleCardsLabels }) {
  const tryKind = (kind: SampleKind) =>
    window.dispatchEvent(new CustomEvent("ci:sample", { detail: { kind } }));
  return (
    <div className="ci-cards" data-shipsite-sample="">
      <article className="ci-card-ex">
        <p className="ci-card-eyebrow">{labels.photoEyebrow}</p>
        <h3>{labels.photoTitle}</h3>
        <p className="ci-card-body">{labels.photoBody}</p>
        <div className="ci-example-pair">
          <SampleSceneSvg label={labels.before} />
          <SampleSceneSvg inverted label={labels.after} />
        </div>
        <p className="ci-card-spec">{labels.photoSpec}</p>
        <button type="button" className="ci-try-link" data-shipsite-sample onClick={() => tryKind("photo")}>
          {labels.try}
        </button>
      </article>
      <article className="ci-card-ex">
        <p className="ci-card-eyebrow">{labels.lineEyebrow}</p>
        <h3>{labels.lineTitle}</h3>
        <p className="ci-card-body">{labels.lineBody}</p>
        <div className="ci-example-pair ci-pair-flat">
          <LineArtSvg label={labels.before} />
          <LineArtSvg inverted label={labels.after} />
        </div>
        <p className="ci-card-spec">{labels.lineSpec}</p>
        <button type="button" className="ci-try-link" data-shipsite-sample onClick={() => tryKind("line")}>
          {labels.try}
        </button>
      </article>
      <article className="ci-card-ex">
        <p className="ci-card-eyebrow">{labels.monoEyebrow}</p>
        <h3>{labels.monoTitle}</h3>
        <p className="ci-card-body">{labels.monoBody}</p>
        <div className="ci-example-pair">
          <MonoSceneSvg label={labels.before} />
          <MonoSceneSvg inverted label={labels.after} />
        </div>
        <p className="ci-card-spec">{labels.monoSpec}</p>
        <button type="button" className="ci-try-link" data-shipsite-sample onClick={() => tryKind("mono")}>
          {labels.try}
        </button>
      </article>
    </div>
  );
}

/** The sample pair under the tool: original beside inverted, and a way to try that exact sample. */
export function SamplePair({
  labels,
}: {
  labels: { caption: string; before: string; after: string; use: string };
}) {
  const use = () => window.dispatchEvent(new CustomEvent("ci:sample"));
  return (
    <div className="ci-sample" data-shipsite-sample="">
      <p className="ci-sample-note">{labels.caption}</p>
      <div className="ci-sample-grid">
        <figure className="ci-sample-fig">
          <SampleSceneSvg label={labels.before} />
          <figcaption>{labels.before}</figcaption>
        </figure>
        <figure className="ci-sample-fig">
          <SampleSceneSvg inverted label={labels.after} />
          <figcaption>{labels.after}</figcaption>
        </figure>
      </div>
      <div>
        <button type="button" className="ss-secondary" onClick={use}>
          {labels.use}
        </button>
      </div>
    </div>
  );
}
