import { ArrowRight, ArrowUpRight } from "lucide-react";

/**
 * An arrow that leaves and re-enters on hover of the nearest link or button (see .arrow-swap in globals.css).
 * "out" points up and away (external links); "forward" points along the reading direction.
 */
export function SwapArrow({ kind = "out", className = "size-4" }: { kind?: "out" | "forward"; className?: string }) {
  const Icon = kind === "out" ? ArrowUpRight : ArrowRight;
  return (
    <span aria-hidden className={`arrow-swap arrow-${kind} relative inline-grid shrink-0 overflow-hidden rtl:-scale-x-100 ${className}`}>
      <Icon className="arrow-a size-full" />
      <Icon className="arrow-b size-full" />
    </span>
  );
}
