import { cn } from "@/lib/utils";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeStyles = {
  sm: {
    track: "w-8 h-4",
    thumb: "w-3 h-3",
    translate: "translate-x-4",
  },
  md: {
    track: "w-11 h-6",
    thumb: "w-5 h-5",
    translate: "translate-x-5",
  },
  lg: {
    track: "w-14 h-7",
    thumb: "w-6 h-6",
    translate: "translate-x-7",
  },
};

export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = "md",
}: SwitchProps) {
  const styles = sizeStyles[size];

  return (
    <label
      className={cn(
        "flex items-center gap-3 cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative inline-flex shrink-0 rounded-full transition-colors duration-200",
          "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-900",
          styles.track,
          checked ? "bg-primary-500" : "bg-dark-600"
        )}
      >
        <span
          className={cn(
            "inline-block rounded-full bg-white shadow-lg transform transition-transform duration-200",
            styles.thumb,
            "translate-x-0.5 my-auto",
            checked && styles.translate
          )}
        />
      </button>
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <span className="text-sm font-medium text-dark-100">{label}</span>
          )}
          {description && (
            <span className="text-xs text-dark-400">{description}</span>
          )}
        </div>
      )}
    </label>
  );
}
