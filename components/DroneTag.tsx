import { Camera } from "lucide-react";

export function DroneTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white/95 text-[11px] font-medium tracking-wide border border-white/15 ${className}`}
    >
      <Camera className="w-3 h-3 text-emerald-300" aria-hidden="true" />
      Actual drone image
    </span>
  );
}
