"use client";
import { useState, useEffect, useRef } from "react";
import { Circle, CircleDot, Maximize2, Minimize2 } from "lucide-react";
import "@/styles/image-slider.css";
import usefullscreen from "@/hooks/use-fullscreen"; // make sure this path matches your file

type Img = { url: string; alt: string };
type Props = { images: Img[]; className?: string };

export function ImageSlider({ images, className = "" }: Props) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false); 
  const n = images.length;
  if (n === 0) return null;

  // Fullscreen hook
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFullScreen, toggleFullScreen } = usefullscreen(containerRef);
  
  // Auto-slide every 5s unless paused or fullscreen
  useEffect(() => {
    if (paused || isFullScreen) return;
    const interval = setInterval(() => {
      setIdx((i) => (i === n - 1 ? 0 : i + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [n, paused, isFullScreen]);

  const goToSlide = (i: number) => {
    setIdx(i);
    setPaused(true); // stop auto after manual click
  };

  return (
    <section aria-label="Image Slider" className={`relative w-full ${className}`}>
      <div
        ref={containerRef}
        className="slider-viewport relative overflow-hidden rounded-2xl bg-neutral-100"
        onDoubleClick={() => {
          setPaused(true);
          toggleFullScreen();
        }}
      >
        {/* Track */}
        <div
          className="img-slider-track transition-transform duration-700 ease-[cubic-bezier(.22,.61,.36,1)] will-change-transform"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {images.map(({ url, alt }) => (
            <img key={url} src={url} alt={alt} className="img-slider-img" />
          ))}
        </div>

        {/* Fullscreen toggle */}
        <button
          type="button"
          onClick={() => {
            setPaused(true);
            toggleFullScreen();
          }}
          aria-label={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          className="absolute top-2 right-2 z-10 rounded-full bg-black/30 p-1 text-white hover:bg-black/50 focus:outline-none focus:ring-2 focus:ring-white"
        >
          {isFullScreen ? <Minimize2 className="h-6 w-6" /> : <Maximize2 className="h-6 w-6" />}
        </button>

        {/* Dots */}
        {n > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
            {images.map(({ url }, i) => (
              <button
                key={url}
                onClick={() => goToSlide(i)}
                className="img-slider-dot-btn"
                aria-label={`Go to slide ${i + 1}`}
              >
                {i === idx ? <CircleDot className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
