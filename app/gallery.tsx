"use client";

import Image from "next/image";
import { type Touch, useRef, useState } from "react";
import { featured, type Still, stills } from "./stills";

function revealThumbnail(node: HTMLButtonElement | null) {
  if (!node) return;
  if (node.parentElement?.contains(document.activeElement)) {
    node.focus({ preventScroll: true });
  }
  node.scrollIntoView({ inline: "center", block: "nearest" });
}

function FullStill({ still }: { still: Still }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  if (status === "error") {
    return (
      <p role="alert" className="text-center">
        This still couldn’t load.{" "}
        <button type="button" className="underline" onClick={() => setStatus("loading")}>
          Try again
        </button>
      </p>
    );
  }
  return (
    <>
      {status === "loading" && (
        <span role="status" className="text-base">
          Loading still…
        </span>
      )}
      <Image
        src={`/stills/${still.id}.webp`}
        alt={still.alt}
        fill
        unoptimized
        loading="eager"
        fetchPriority="high"
        className="object-contain"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </>
  );
}

export function Gallery() {
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<Touch | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  function open(index: number) {
    setIndex(index);
    viewer.current?.showModal();
  }

  function move(direction: -1 | 1) {
    setIndex((current) => {
      if (current === null) return null;
      return (current + direction + stills.length) % stills.length;
    });
  }

  return (
    <>
      <div className="work-grid">
        {featured.map(({ id, alt, portrait }, position) => {
          return (
            <button
              key={id}
              type="button"
              className={portrait ? "frame portrait" : "frame landscape"}
              onClick={() => open(position)}
              aria-haspopup="dialog"
            >
              <span className="sr-only">Enlarge </span>
              <Image
                src={`/stills/${id}.webp`}
                alt={alt}
                fill
                sizes={
                  portrait
                    ? "(max-width: 680px) 46vw, (max-width: 1440px) 22vw, 320px"
                    : "(max-width: 680px) 92vw, (max-width: 1440px) 46vw, 650px"
                }
              />
            </button>
          );
        })}
      </div>
      <button type="button" className="view-all" aria-haspopup="dialog" onClick={() => open(0)}>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z" />
        </svg>
        View all {stills.length} stills
      </button>
      <dialog
        className="viewer"
        aria-label="Film stills"
        ref={viewer}
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <div className="viewer-bar flex items-center justify-between">
          <span aria-live="polite" aria-atomic="true" className="tabular-nums">
            {index !== null && (
              <>
                {`${index + 1} / ${stills.length}`}
                <span className="sr-only"> {stills[index].alt}</span>
              </>
            )}
          </span>
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => viewer.current?.close()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m5 5 14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        {index !== null && (
          <>
            <div
              className="stage relative grid place-items-center"
              onTouchStart={({ touches }) => {
                touch.current = touches.length === 1 ? touches[0] : null;
              }}
              onTouchEnd={({ changedTouches }) => {
                const start = touch.current;
                if (!start) return;
                touch.current = null;
                const dx = changedTouches[0].clientX - start.clientX;
                const dy = changedTouches[0].clientY - start.clientY;
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
              }}
            >
              <FullStill key={stills[index].id} still={stills[index]} />
              <button
                type="button"
                className="previous"
                onClick={() => move(-1)}
                aria-label="Previous still"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 4-8 8 8 8" />
                </svg>
              </button>
              <button
                type="button"
                className="next"
                onClick={() => move(1)}
                aria-label="Next still"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 4 8 8-8 8" />
                </svg>
              </button>
            </div>
            <div className="thumbnails">
              {stills.map(({ id, alt }, position) => (
                <button
                  key={id}
                  ref={position === index ? revealThumbnail : null}
                  type="button"
                  aria-current={position === index}
                  tabIndex={position === index ? 0 : -1}
                  aria-label={`Still ${position + 1}, ${alt}`}
                  onClick={() => setIndex(position)}
                  className="relative"
                >
                  <Image
                    src={`/stills/${id}.webp`}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
