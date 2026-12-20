import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import type { Sample } from "./palette";
import type { Still } from "./stills";
import { drawWaveform } from "./waveform";

function rgbLabel(hex: string) {
  return ["R", "G", "B"]
    .map((channel, index) => {
      const start = 1 + index * 2;
      return `${channel} ${Number.parseInt(hex.slice(start, start + 2), 16)}`;
    })
    .join(" · ");
}

function Locator({ sample }: { sample: Sample }) {
  const { hex, x, y } = sample;
  return (
    <span
      aria-hidden="true"
      className="locator"
      style={{ left: `${x}%`, top: `${y}%`, color: hex }}
    />
  );
}

export function FrameStudy({ still, clean }: { still: Still; clean: boolean }) {
  const waveform = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [pinned, setPinned] = useState<Sample | null>(null);
  const [preview, setPreview] = useState<Sample | null>(null);
  const [showWaveform, setShowWaveform] = useState(false);
  const active = clean ? null : (preview ?? pinned);

  return (
    <figure
      className={still.aspect < 1 ? "study vertical" : "study horizontal"}
      style={{ "--aspect": still.aspect } as CSSProperties}
    >
      <div className="print">
        {status === "error" ? (
          <p role="alert" className="text-center">
            This still couldn’t load.{" "}
            <button type="button" className="underline" onClick={() => setStatus("loading")}>
              Try again
            </button>
          </p>
        ) : (
          <div className="photograph">
            {status === "loading" && <span role="status">Loading still…</span>}
            <Image
              src={still.image}
              alt={still.alt}
              fill
              unoptimized
              loading="eager"
              fetchPriority="high"
              onLoad={({ currentTarget }) => {
                // WebKit can report a decoded WebP one paint before its pixels are readable.
                requestAnimationFrame(() => {
                  if (!waveform.current) return;
                  drawWaveform(waveform.current, currentTarget);
                  setStatus("loaded");
                });
              }}
              onError={() => setStatus("error")}
            />
            {active && status === "loaded" && <Locator sample={active} />}
          </div>
        )}
      </div>
      <figcaption hidden={clean} data-waveform={showWaveform}>
        <div className="grade-note">
          <h2>{still.title}</h2>
          {still.note && <p>{still.note}</p>}
        </div>
        <div className="study-tools">
          <div className="study-switch">
            <button
              type="button"
              aria-pressed={!showWaveform}
              onClick={() => setShowWaveform(false)}
            >
              Color palette
            </button>
            <button
              type="button"
              aria-pressed={showWaveform}
              onClick={() => setShowWaveform(true)}
            >
              RGB waveform
            </button>
            {!showWaveform && (
              <span className="tap-hint">{pinned ? "Tap to clear" : "Tap a color"}</span>
            )}
          </div>
          <div className="palette">
            <div className="study-label">
              Color palette
              <span>{pinned ? "Select again to clear" : "Select to locate"}</span>
            </div>
            <div className="swatches">
              {still.palette.map((sample) => (
                <button
                  key={`${sample.x},${sample.y}`}
                  type="button"
                  aria-label={`Locate ${sample.hex} in the frame`}
                  aria-pressed={pinned === sample}
                  data-active={active === sample}
                  disabled={status !== "loaded"}
                  onPointerMove={(event) => {
                    if (event.pointerType === "mouse" && (event.movementX || event.movementY))
                      setPreview(sample);
                  }}
                  onPointerLeave={() => setPreview(null)}
                  onFocus={(event) => {
                    if (event.target.matches(":focus-visible")) setPreview(sample);
                  }}
                  onBlur={() => setPreview(null)}
                  onClick={() => {
                    setPreview(null);
                    setPinned(pinned === sample ? null : sample);
                  }}
                >
                  <span style={{ backgroundColor: sample.hex }} />
                  {sample.hex}
                </button>
              ))}
            </div>
          </div>
          <div className="scope">
            <div className="study-label">
              RGB waveform
              {active && <span className="tabular-nums">{rgbLabel(active.hex)}</span>}
            </div>
            <div className="trace">
              <canvas ref={waveform} width="640" height="256" />
              {active && (
                <span
                  className="scan-line"
                  aria-hidden="true"
                  style={{ left: `${active.x}%` }}
                />
              )}
            </div>
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
