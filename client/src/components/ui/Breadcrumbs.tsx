import { Link } from "react-router-dom";
import { ArrowRight2, Home2 } from "iconsax-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
  className?: string;
}

export function Breadcrumbs({
  items,
  showHome = true,
  className,
}: BreadcrumbsProps) {
  const allItems = showHome
    ? [{ label: "Ana Sayfa", href: "/" }, ...items]
    : items;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center gap-2 text-sm", className)}
    >
      {showHome && (
        <Link
          to="/"
          className="text-dark-400 hover:text-dark-200 transition-colors"
          aria-label="Ana Sayfa"
        >
          <Home2 size={16} />
        </Link>
      )}
      {allItems.map((item, index) => {
        const isLast = index === allItems.length - 1;
        const isFirst = index === 0;

        if (showHome && isFirst) return null;

        return (
          <div key={index} className="flex items-center gap-2">
            <ArrowRight2 size={14} className="text-dark-500" />
            {item.href && !isLast ? (
              <Link
                to={item.href}
                className="text-dark-400 hover:text-dark-200 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className={cn(isLast ? "text-dark-200" : "text-dark-400")}>
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
