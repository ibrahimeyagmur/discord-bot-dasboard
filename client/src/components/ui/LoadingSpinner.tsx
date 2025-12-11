import { FourSquare } from "react-loading-indicators";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  text?: string;
}

const sizeMap = {
  sm: "small" as const,
  md: "medium" as const,
  lg: "large" as const,
};

export function LoadingSpinner({
  size = "md",
  className,
  text,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className
      )}
    >
      <FourSquare color="#5865F2" size={sizeMap[size]} text="" textColor="" />
      {text && <p className="text-sm text-slate-400">{text}</p>}
    </div>
  );
}

// Tam sayfa loading
export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <FourSquare color="#5865F2" size="large" text="" textColor="" />
        <p className="text-slate-400">Yükleniyor...</p>
      </div>
    </div>
  );
}

// Skeleton loader
interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("animate-pulse bg-neutral-800 rounded", className)} />
  );
}
