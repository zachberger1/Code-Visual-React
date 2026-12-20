import { ChipMark } from "./LogoMarks";
import { cn } from "@/lib/utils";

/** Primary logo: the Code Visual chip mark plus wordmark. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group inline-flex items-center gap-3", className)}>
      <ChipMark bare className="h-14 w-14 shrink-0 transition-transform duration-500 group-hover:scale-105" />
      <span className="font-display text-lg font-semibold tracking-tight text-white">
        Code<span className="text-gradient">Visual</span>
      </span>
    </span>
  );
}
