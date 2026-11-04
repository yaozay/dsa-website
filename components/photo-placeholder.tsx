import { ImageIcon, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

type PhotoPlaceholderProps = {
  label: string;
  className?: string;
  tone?: "light" | "dark";
};

export function PhotoPlaceholder({ label, className, tone = "light" }: PhotoPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden",
        tone === "dark" ? "bg-[#3b3632]" : "bg-[#e9e2da]",
        className
      )}
      aria-label={`${label} photo placeholder`}
      role="img"
    >
      <div className="relative flex flex-col items-center px-6 text-center">
        <span className={cn("flex size-12 items-center justify-center rounded-full border", tone === "dark" ? "border-white/15 text-white/55" : "border-black/10 text-[#77706a]")}>
          <ImageIcon className="size-5" strokeWidth={1.6} />
        </span>
        <p className={cn("mt-4 text-xs font-semibold uppercase tracking-[0.16em]", tone === "dark" ? "text-white/65" : "text-[#756f69]")}>
          {label}
        </p>
        <span className={cn("mt-2 inline-flex items-center gap-1 text-xs", tone === "dark" ? "text-white/35" : "text-[#98918b]")}>
          <Plus className="size-3" /> Photo coming soon
        </span>
      </div>
    </div>
  );
}
