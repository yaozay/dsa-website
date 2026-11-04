import { ImageIcon, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

type PhotoPlaceholderProps = {
  label: string;
  className?: string;
};

export function PhotoPlaceholder({ label, className }: PhotoPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#e9e5e1]",
        className
      )}
      aria-label={`${label} photo placeholder`}
      role="img"
    >
      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,.28)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.28)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-black/10 bg-white/70 text-[#77706a] shadow-sm backdrop-blur">
          <ImageIcon className="size-5" strokeWidth={1.6} />
        </span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#756f69]">
          {label}
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#98918b]">
          <Plus className="size-3" /> Add photo later
        </span>
      </div>
    </div>
  );
}
