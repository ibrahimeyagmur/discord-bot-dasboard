import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";
type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-dark-700 text-dark-200",
  primary: "bg-primary-500/20 text-primary-400 border-primary-500/30",
  success: "bg-green-500/20 text-green-400 border-green-500/30",
  warning: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  danger: "bg-red-500/20 text-red-400 border-red-500/30",
  info: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs",
  lg: "px-3 py-1.5 text-sm",
};

export function Badge({
  children,
  variant = "default",
  size = "md",
  icon,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium rounded-full border",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

interface StatusBadgeProps {
  status: "active" | "inactive" | "error" | "pending";
  showDot?: boolean;
}

const statusConfig = {
  active: { label: "Aktif", variant: "success" as BadgeVariant },
  inactive: { label: "Pasif", variant: "default" as BadgeVariant },
  error: { label: "Hata", variant: "danger" as BadgeVariant },
  pending: { label: "Beklemede", variant: "warning" as BadgeVariant },
};

export function StatusBadge({ status, showDot = true }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant={config.variant}>
      {showDot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            status === "active" && "bg-green-400",
            status === "inactive" && "bg-dark-400",
            status === "error" && "bg-red-400",
            status === "pending" && "bg-yellow-400"
          )}
        />
      )}
      {config.label}
    </Badge>
  );
}
