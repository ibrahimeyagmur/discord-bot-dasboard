import { cn } from "@/lib/utils";

interface LogoProps {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: { icon: "w-6 h-6", text: "text-lg" },
  md: { icon: "w-8 h-8", text: "text-xl" },
  lg: { icon: "w-10 h-10", text: "text-2xl" },
};

export function Logo({ showText = true, size = "md", className }: LogoProps) {
  const styles = sizeStyles[size];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center",
          styles.icon
        )}
      >
        <span className="text-white font-bold text-sm">iD</span>
      </div>
      {showText && (
        <span className={cn("font-bold text-dark-100", styles.text)}>IDev</span>
      )}
    </div>
  );
}
