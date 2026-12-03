import { Camera } from "lucide-react";

export function DroneTag({
  className = "",
  label = "Actual drone image",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E0E0E]/60 backdrop-blur-md text-[#F5F1EA]/90 text-[11px] font-medium tracking-wider uppercase border border-[#F5F1EA]/15 ${className}`}
    >
      <Camera className="w-3 h-3 text-[#C8A96A]" aria-hidden="true" />
      {label}
    </span>
  );
}
