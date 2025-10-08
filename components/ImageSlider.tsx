"use client";
// Modern responsive gallery using Next/Image
// Features: autoplay (pause on hover), keyboard nav, swipe, fullscreen,
// optional date/time chip overlay per slide

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Maximize2, Minimize2, ChevronLeft, ChevronRight } from "lucide-react";
import usefullscreen from "@/hooks/use-fullscreen";

type Chip = { dateLabel?: string; timeLabel?: string };

type Img = {
  url: string;
  alt: string;
  /** Optional pill overlay like “Aug 24 • 1:00 PM – 3:00 PM” */
  chip?: Chip;
};

interface GalleryProps {
  images: Img[];
  className?: string;
  intervalMs?: number;
  /** Aspect ratio wrapper (Tailwind). Ex: "aspect-[6/5]" | "aspect-video" */
  aspect?: string;
}

export function ImageSlider({
  images,
  className = "",
  intervalMs = 3500,
  aspect = "aspect-[6/5]",
}: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Your existing fullscreen hook (works the same as on home page)
  const { isFullScreen, toggleFullScreen } = usefullscreen(viewportRef as any);

  const total = images.length;
  if (!total) return null;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const go = (i: number) => setIndex(((i % total) + total) % total);

  // Autoplay
  useEffect(() => {
    if (paused || isFullScreen) return;
    const id = setInterval(next, intervalMs);
    return () => clearInterval(id);
  }, [paused, isFullScreen, next, intervalMs]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!viewportRef.current) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape" && isFullScreen) toggleFullScreen();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev, isFullScreen, toggleFullScreen]);

  // Gesture / swipe
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let startX = 0;
    let delta = 0;
    let dragging = false;

    const onStart = (x: number) => {
      dragging = true;
      startX = x;
      delta = 0;
      setPaused(true);
    };
    const onMove = (x: number) => {
      if (!dragging) return;
      delta = x - startX;
    };
    const onEnd = () => {
      if (!dragging) return;
      if (delta < -60) next();
      else if (delta > 60) prev();
      dragging = false;
      delta = 0;
      setPaused(false);
    };

    const touchStart = (e: TouchEvent) => onStart(e.touches[0].clientX);
    const touchMove = (e: TouchEvent) => onMove(e.touches[0].clientX);
    const touchEnd = () => onEnd();

    const mouseDown = (e: MouseEvent) => onStart(e.clientX);
    const mouseMove = (e: MouseEvent) => onMove(e.clientX);
    const mouseUp = () => onEnd();

    el.addEventListener("touchstart", touchStart, { passive: true });
    el.addEventListener("touchmove", touchMove, { passive: true });
    el.addEventListener("touchend", touchEnd);
    el.addEventListener("mousedown", mouseDown);
    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseup", mouseUp);

    return () => {
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("touchmove", touchMove);
      el.removeEventListener("touchend", touchEnd);
      el.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseup", mouseUp);
    };
  }, [next, prev]);

  return (
    <div className={`relative w-full select-none ${className}`}>
      <div
        ref={viewportRef}
        className={`group relative overflow-hidden rounded-3xl bg-neutral-100 ${aspect} shadow-xl ring-1 ring-black/5`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onDoubleClick={() => toggleFullScreen()}
      >
        {/* Slides */}
        <div className="relative h-full w-full">
          {images.map((img, i) => {
            const active = i === index;
            return (
              <div
                key={img.url + i}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  active ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={!active}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 600px"
                  priority={i === 0}
                  className="object-cover"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                />

                {/* subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-black/10 pointer-events-none" />

                {/* optional date/time chip */}
                {img.chip && (img.chip.dateLabel || img.chip.timeLabel) && (
                  <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-md bg-black/55 text-white/95 backdrop-blur-sm px-2.5 py-1.5 shadow-sm">
                    {img.chip.dateLabel && (
                      <span className="text-xs font-semibold tracking-wide">
                        {img.chip.dateLabel}
                      </span>
                    )}
                    {img.chip.timeLabel && (
                      <>
                        <span className="h-4 w-px bg-white/30" />
                        <span className="text-[12px] font-medium">
                          {img.chip.timeLabel}
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Controls */}
        {total > 1 && (
          <>
            <button
              aria-label="Previous"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/60 backdrop-blur hover:bg-white shadow transition opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              aria-label="Next"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/60 backdrop-blur hover:bg-white shadow transition opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Dots */}
        {total > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-white shadow"
                    : "w-2.5 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}

        {/* Fullscreen toggle */}
        <button
          aria-label={isFullScreen ? "Exit fullscreen" : "Enter fullscreen"}
          onClick={() => toggleFullScreen()}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/70 hover:bg-white backdrop-blur shadow text-slate-700"
        >
          {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
