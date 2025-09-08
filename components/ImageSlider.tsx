"use client";
import { useState } from "react";
import { ArrowBigLeft, ArrowBigRight, Circle, CircleDot } from "lucide-react";
import "@/styles/image-slider.css";

type Img = { url: string; alt: string };
type Props = { images: Img[]; className?: string };

export function ImageSlider({ images, className = "" }: Props) {
  const [idx, setIdx] = useState(0);
  const n = images.length;
  if (n === 0) return null;

  const next = () => setIdx(i => (i === n - 1 ? 0 : i + 1));
  const prev = () => setIdx(i => (i === 0 ? n - 1 : i - 1));

  return (
    <section aria-label="Image Slider" className={`relative w-full ${className}`}>
      <div className="slider-viewport relative overflow-hidden rounded-2xl bg-neutral-100">
        <div className="img-slider-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
          {images.map(({ url, alt }) => (
            <img key={url} src={url} alt={alt} className="img-slider-img" />
          ))}
        </div>

        {n > 1 && (
          <>
            <button onClick={prev} className="img-slider-btn left-2" aria-label="Previous">
              <ArrowBigLeft className="h-6 w-6" />
            </button>
            <button onClick={next} className="img-slider-btn right-2" aria-label="Next">
              <ArrowBigRight className="h-6 w-6" />
            </button>

            <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
              {images.map(({ url }, i) => (
                <button key={url} onClick={() => setIdx(i)} className="img-slider-dot-btn" aria-label={`Go to slide ${i + 1}`}>
                  {i === idx ? <CircleDot className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
