"use client";
// The color inverter itself. The visitor's image is decoded with
// createImageBitmap, every pixel's RGB channel is flipped to 255 minus its
// value (alpha untouched) on a canvas, and the PNG result lands in the
// mirrored pane on the checkerboard, downloadable and copyable. Nothing
// uploads. Sample runs (the built-in scene) are marked so they never count
// as customer jobs.
import { useCallback, useEffect, useRef, useState } from "react";
import { Dropzone, PrimaryAction, ToolFrame } from "../Layout";
import { drawSampleScene, SAMPLE_H, SAMPLE_W, type SampleKind } from "./SampleScene";
import type { UiStrings } from "../../lib/ui-strings";

const MAX_BYTES = 52428800;
const MAX_PIXELS = 80_000_000;
const ACCEPT = "image/png,image/jpeg,image/webp,image/gif";
const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

// The six bundled sample photos (public-domain / CC0), served locally from
// /samples/ — the same files the example cards show, inverted twins produced
// by this site's own 255 − RGB pipeline. Sample runs fetch these from the
// site itself; there is no external image host anywhere in the flow.
const SAMPLE_ASSETS: Partial<Record<SampleKind, { src: string; type: "image/webp" | "image/png" }>> = {
  photo: { src: "/samples/photo.webp", type: "image/webp" },
  portrait: { src: "/samples/portrait.webp", type: "image/webp" },
  still: { src: "/samples/still.webp", type: "image/webp" },
  night: { src: "/samples/night.webp", type: "image/webp" },
  line: { src: "/samples/line.png", type: "image/png" },
  mono: { src: "/samples/mono.webp", type: "image/webp" },
};

type Phase = "empty" | "loaded" | "working" | "success" | "error";
type Run = { url: string; blob: Blob; w: number; h: number; bytes: number };

class NotAnImageError extends Error {}
class DeviceLimitError extends Error {}

function fmtSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

async function invert(file: File): Promise<Run> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new NotAnImageError();
  }
  const w = bitmap.width;
  const h = bitmap.height;
  if (w < 1 || h < 1 || w * h > MAX_PIXELS) {
    bitmap.close();
    throw new DeviceLimitError();
  }
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new DeviceLimitError();
  }
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  let image: ImageData;
  try {
    image = ctx.getImageData(0, 0, w, h);
  } catch {
    throw new DeviceLimitError();
  }
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255 - data[i];
    data[i + 1] = 255 - data[i + 1];
    data[i + 2] = 255 - data[i + 2];
  }
  ctx.putImageData(image, 0, 0);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new DeviceLimitError();
  return { url: URL.createObjectURL(blob), blob, w, h, bytes: blob.size };
}

export function InverterTool({ strings }: { strings: UiStrings }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [phase, setPhase] = useState<Phase>("empty");
  const [errorCode, setErrorCode] = useState<string | undefined>(undefined);
  const [notice, setNotice] = useState<string | null>(null);
  const [run, setRun] = useState<Run | null>(null);
  const [over, setOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const pickRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const urlsRef = useRef<string[]>([]);

  useEffect(
    () => () => {
      for (const url of urlsRef.current) URL.revokeObjectURL(url);
    },
    [],
  );

  // Step one of the flow: accept and show the visitor's image. Nothing runs
  // until they press the one primary action.
  const loadFile = useCallback(
    (chosen: File, sample: boolean) => {
      setCopied(false);
      setCopyFailed(false);
      if (chosen.size > MAX_BYTES) {
        setNotice(strings.tooLarge);
        return;
      }
      if (chosen.type && !ALLOWED.has(chosen.type)) {
        setNotice(strings.notImage);
        return;
      }
      setNotice(null);
      setErrorCode(undefined);
      const preview = URL.createObjectURL(chosen);
      urlsRef.current.push(preview);
      setPreviewUrl(preview);
      setFile(chosen);
      setIsSample(sample);
      setRun(null);
      setPhase("loaded");
    },
    [strings],
  );

  // Step two: the one primary run, over the image already on show.
  const invertNow = useCallback(
    async (chosen: File) => {
      setCopied(false);
      setCopyFailed(false);
      setPhase("working");
      try {
        const result = await invert(chosen);
        setRun(result);
        setPhase("success");
      } catch (error) {
        if (error instanceof NotAnImageError) {
          setErrorCode("unsupported_format");
          setNotice(strings.notImage);
        } else {
          setErrorCode("decode_failed");
          setNotice(strings.device);
        }
        setPhase("error");
      }
    },
    [strings],
  );

  // Sample controls load the built-in scene into the tool, marked as a
  // sample; the run itself stays the visitor's own press of the primary
  // action, which removes the mark and ends in success or error.
  const loadSample = useCallback(
    async (kind: SampleKind = "photo") => {
      // A real run uses the bundled photo asset, fetched locally and fed
      // through the same pipeline as any visitor upload; if it cannot be
      // fetched, the drawn-canvas scene below still visibly completes the
      // sample (deterministic in-page fallback).
      const asset = SAMPLE_ASSETS[kind];
      if (asset) {
        try {
          const response = await fetch(asset.src);
          if (!response.ok) throw new Error("sample asset missing");
          const blob = await response.blob();
          const ext = asset.type === "image/webp" ? "webp" : asset.type === "image/png" ? "png" : "jpg";
          loadFile(new File([blob], `color-inverter-sample-${kind}.${ext}`, { type: asset.type }), true);
          return;
        } catch {
          // fall through to the drawn scene below
        }
      }
      const fallbackKind: "photo" | "photo-jpg" | "line" | "mono" =
        kind === "line" ? "line" : kind === "mono" ? "mono" : kind === "photo-jpg" ? "photo-jpg" : "photo";
      let blob: Blob;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = SAMPLE_W * 2;
        canvas.height = SAMPLE_H * 2;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new DeviceLimitError();
        drawSampleScene(ctx, 2, fallbackKind);
        const asJpg = fallbackKind.endsWith("-jpg");
        const made = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, asJpg ? "image/jpeg" : "image/png", 0.92),
        );
        if (!made) throw new DeviceLimitError();
        blob = made;
      } catch {
        setErrorCode("decode_failed");
        setNotice(strings.device);
        setPhase("error");
        return;
      }
      const asJpg = fallbackKind.endsWith("-jpg");
      loadFile(
        new File(
          [blob],
          `color-inverter-sample-${fallbackKind}.${asJpg ? "jpg" : "png"}`,
          { type: asJpg ? "image/jpeg" : "image/png" },
        ),
        true,
      );
    },
    [loadFile, strings],
  );

  const sampleRef = useRef(loadSample);
  useEffect(() => {
    sampleRef.current = loadSample;
  }, [loadSample]);

  // The hero's thumbnails and the example cards ask the tool to run one exact
  // sample; the hero's primary button opens the tool's own file picker.
  const openPickerRef = useRef<() => void>(() => {});
  useEffect(() => {
    const onSample = (event: Event) => {
      const kind = (event as CustomEvent<{ kind?: SampleKind }>).detail?.kind ?? "photo";
      frameRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      void sampleRef.current(kind);
    };
    const onChoose = () => {
      frameRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
      openPickerRef.current();
    };
    window.addEventListener("ci:sample", onSample);
    window.addEventListener("ci:choose", onChoose);
    return () => {
      window.removeEventListener("ci:sample", onSample);
      window.removeEventListener("ci:choose", onChoose);
    };
  }, []);

  // Sample runs stay out of the task funnel: the kit skips this root's state
  // transitions while the mark is on, and a real file pick removes it.
  useEffect(() => {
    const section = frameRef.current?.querySelector("section.ss-tool");
    if (!section) return;
    if (isSample) section.setAttribute("data-shipsite-manual-tasks", "");
    else section.removeAttribute("data-shipsite-manual-tasks");
  }, [isSample, phase]);

  // Paste anywhere on the page brings an image straight into the tool.
  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      const pasted = event.clipboardData?.files?.[0];
      if (pasted) {
        event.preventDefault();
        loadFile(pasted, false);
      }
    };
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, [loadFile]);

  const clear = () => {
    setFile(null);
    setPreviewUrl(null);
    setRun(null);
    setIsSample(false);
    setPhase("empty");
    setErrorCode(undefined);
    setNotice(null);
    setCopied(false);
    setCopyFailed(false);
  };

  const runAgain = () => {
    if (file && phase !== "working") void invertNow(file);
  };

  const copy = async () => {
    if (!run) return;
    try {
      if (!navigator.clipboard || typeof ClipboardItem === "undefined") throw new Error("unsupported");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": run.blob })]);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  const onPick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    event.target.value = "";
    if (chosen) loadFile(chosen, false);
  };

  // The hero's choose event opens whichever picker fits the tool's state.
  useEffect(() => {
    openPickerRef.current = () => (file ? replaceRef.current?.click() : pickRef.current?.click());
  });

  const state: "idle" | "working" | "success" | "error" =
    phase === "working" ? "working" : phase === "success" ? "success" : phase === "error" ? "error" : "idle";
  const downloadName = file ? `${file.name.replace(/\.[^.]+$/, "")}-inverted.png` : "inverted.png";

  const input = (
    <div className="ci-input">
      <input ref={replaceRef} type="file" accept={ACCEPT} className="ss-file-input" aria-label={strings.replace} onChange={onPick} />
      {file ? (
        <div className="ci-have">
          <img className="ci-preview" src={previewUrl ?? undefined} alt={strings.original} />
          <p className="ci-file">
            <span className="ci-file-name">{file.name}</span>
            <span className="ci-file-size">
              {fmtSize(file.size)} · {isSample ? strings.sampleTag : file.type.replace("image/", "").toUpperCase()}
            </span>
          </p>
          <div className="ci-row">
            {/* Replace / Invert another are quiet links, not buttons: each
                stage keeps exactly one primary control (invert, then download). */}
            <button type="button" className="ci-text-link" onClick={() => openPickerRef.current()}>
              {strings.replace}
            </button>
            <button type="button" className="ci-text-link" onClick={clear}>
              {strings.again}
            </button>
          </div>
        </div>
      ) : (
        <Dropzone over={over}>
          {/* the whole zone is one label wrapping the hidden input: clicking
              anywhere in it opens the picker, so the CTA pill below is the
              only button-styled element in the idle tool */}
          <label className="ci-zone">
            <input ref={pickRef} type="file" accept={ACCEPT} className="ss-file-input" onChange={onPick} />
            <svg className="ci-mark" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="20" cy="28" r="12" fill="currentColor" />
              <circle cx="38" cy="28" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
            <span className="ci-drop-title">{strings.dropTitle}</span>
            <span className="ci-drop-hint">{strings.dropHint}</span>
            <span className="ci-zone-cta">{strings.choose}</span>
          </label>
        </Dropzone>
      )}
      {file && phase !== "success" ? (
        <div className="ci-actions">
          <PrimaryAction
            data-jtbd-action="invert-colors"
            data-tool-primary=""
            onClick={() => {
              if (phase === "working" || !file) return;
              // The primary action is always a real customer run: it removes
              // the sample mark so the state machine ends in success or error.
              setIsSample(false);
              void invertNow(file);
            }}
          >
            {strings.invert}
          </PrimaryAction>
        </div>
      ) : null}
      {notice ? (
        <p className="ci-error" role="alert" data-tool-output={phase === "error" ? "" : undefined} data-state={phase === "error" ? "error" : undefined}>
          {notice}
        </p>
      ) : null}
    </div>
  );

  const result = run ? (
    <figure className="ci-result" data-tool-output="" data-state="success">
      <div className="ci-checker">
        <img src={run.url} alt={strings.inverted} />
      </div>
      <figcaption className="ci-meta">
        {run.w} × {run.h} px · {fmtSize(run.bytes)} · PNG{isSample ? ` · ${strings.sampleTag}` : ""}
      </figcaption>
      <div className="ci-result-actions">
        <a className="ss-primary" href={run.url} download={downloadName} data-shipsite-export="png">
          {strings.download}
        </a>
        <button type="button" className="ss-secondary" onClick={() => void copy()}>
          {copied ? strings.copied : strings.copy}
        </button>
      </div>
      {copyFailed ? (
        <p className="ci-error" role="alert">
          {strings.copyFailed}
        </p>
      ) : null}
    </figure>
  ) : phase === "working" ? (
    <p className="ci-working" role="status" aria-live="polite" data-tool-output="" data-state="working">
      {strings.working}
    </p>
  ) : null;

  return (
    <div
      ref={frameRef}
      data-capability="invert-colors"
      data-operation="file-transform"
      data-state={state}
      data-error={phase === "error" ? errorCode : undefined}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const dropped = event.dataTransfer?.files?.[0];
        if (dropped) loadFile(dropped, false);
      }}
    >
      <ToolFrame id="tool" label={strings.toolLabel} state={state} error={phase === "error" ? errorCode : undefined} input={input} result={result} />
    </div>
  );
}
