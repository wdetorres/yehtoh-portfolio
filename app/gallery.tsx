"use client";

import Image from "next/image";
import { type Touch, useRef, useState } from "react";
import { FrameStudy } from "./frame-study";
import type { Still } from "./stills";

function revealThumbnail(node: HTMLButtonElement | null) {
  if (!node) return;
  if (node.parentElement?.contains(document.activeElement)) {
    node.focus({ preventScroll: true });
  }
  node.scrollIntoView({ inline: "center", block: "nearest" });
}

export function Gallery({ stills }: { stills: Still[] }) {
  const selected = stills.filter((still) => still.featured);
  const featured = (selected.length ? selected : stills).slice(0, 8);
  const featuredRows = [featured.slice(0, 4), featured.slice(4)].filter((row) => row.length);
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<Touch | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [clean, setClean] = useState(false);

  function open(index: number) {
    setClean(false);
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
      <section id="works" aria-labelledby="works-heading">
        <div className="works-title flex items-center justify-between">
          <h2 id="works-heading">Selected works</h2>
          <button
            type="button"
            className="view-all"
            aria-haspopup="dialog"
            onClick={() => open(0)}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z" />
            </svg>
            View all {stills.length} {stills.length === 1 ? "still" : "stills"}
          </button>
        </div>
        {featuredRows.map((row, rowIndex) => {
          const shape = row.map(({ aspect }) => (aspect < 1 ? "P" : "L")).join("");
          const mirrored = shape === (rowIndex === 0 ? "PPLL" : "LLPP");
          return (
            <div key={row[0].image} className={mirrored ? "work-row" : "work-row mixed"}>
              {row.map((still) => {
                const { image, alt, aspect } = still;
                const portrait = aspect < 1;
                return (
                  <button
                    key={image}
                    type="button"
                    className={portrait ? "frame portrait" : "frame landscape"}
                    onClick={() => open(stills.indexOf(still))}
                    aria-haspopup="dialog"
                  >
                    <span className="sr-only">Enlarge </span>
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes={
                        portrait
                          ? "(max-width: 640px) 46vw, (max-width: 1150px) 26vw, 290px"
                          : "(max-width: 640px) 92vw, (max-width: 1150px) 41vw, 450px"
                      }
                    />
                  </button>
                );
              })}
            </div>
          );
        })}
      </section>
      <dialog
        className="viewer"
        data-clean={clean}
        aria-label="Film stills"
        ref={viewer}
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const forward = event.key === "ArrowRight";
          // When a new frame replaces the focused palette, keep keyboard navigation in the dialog.
          if (event.target instanceof Element && event.target.closest(".study")) {
            event.currentTarget
              .querySelector<HTMLButtonElement>(forward ? ".next" : ".previous")
              ?.focus();
          }
          move(forward ? 1 : -1);
        }}
      >
        <div className="viewer-bar">
          <span aria-live="polite" aria-atomic="true" className="counter">
            {index !== null && (
              <>
                <strong>{String(index + 1).padStart(2, "0")}</strong> / {stills.length}
                <span className="sr-only"> {stills[index].alt}</span>
              </>
            )}
          </span>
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

          <button className="view-mode" type="button" onClick={() => setClean(!clean)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={
                  clean
                    ? "M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3"
                    : "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"
                }
              />
            </svg>
            {clean ? "Show details" : "Frame only"}
          </button>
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
              className="stage"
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
              <FrameStudy key={stills[index].image} still={stills[index]} clean={clean} />
            </div>
            <div className="thumbnails" hidden={clean}>
              {stills.map(({ image, alt }, position) => (
                <button
                  key={image}
                  ref={!clean && position === index ? revealThumbnail : null}
                  type="button"
                  aria-current={position === index}
                  tabIndex={position === index ? 0 : -1}
                  aria-label={`Still ${position + 1}, ${alt}`}
                  onClick={() => setIndex(position)}
                  className="thumbnail relative"
                >
                  <Image src={image} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
