"use client";
import { useState, useEffect } from "react";
import { Circle, CircleDot } from "lucide-react";
import "@/styles/image-slider.css";

type Img = { url: string; alt: string };
type Props = { images: Img[]; className?: string };

export function ImageSlider({ images, className = "" }: Props) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false); // NEW
  const n = images.length;
  if (n === 0) return null;

  
  useEffect(() => {
    if (paused) return; 
    const interval = setInterval(() => {
      setIdx((i) => (i === n - 1 ? 0 : i + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [n, paused]);

  const goToSlide = (i: number) => {
    setIdx(i);
    setPaused(true); 
  };

  return (
    <section aria-label="Image Slider" className={`relative w-full ${className}`}>
      <div className="slider-viewport relative overflow-hidden rounded-2xl bg-neutral-100">
        <div
          className="img-slider-track transition-transform duration-700 ease-[cubic-bezier(.22,.61,.36,1)] will-change-transform"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {images.map(({ url, alt }) => (
            <img key={url} src={url} alt={alt} className="img-slider-img" />
          ))}
        </div>

        {n > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
            {images.map(({ url }, i) => (
              <button
                key={url}
                onClick={() => goToSlide(i)} // Use new handler
                className="img-slider-dot-btn"
                aria-label={`Go to slide ${i + 1}`}
              >
                {i === idx ? (
                  <CircleDot className="h-4 w-4" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
