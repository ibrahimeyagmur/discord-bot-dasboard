import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home2,
  Setting2,
  MessageQuestion,
  Logout,
  ArrowLeft2,
} from "iconsax-react";
import { Logo } from "@/components/common/Logo";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { cn } from "@/lib/utils";
import { DISCORD_INVITE_URL } from "@/lib/constants";

const menuItems = [
  { label: "Genel Bakış", href: "/dashboard", icon: Home2 },
  { label: "Ayarlar", href: "/dashboard/settings", icon: Setting2 },
];

interface DashboardSidebarProps {
  isCollapsed?: boolean;
}

export function DashboardSidebar({
  isCollapsed = false,
}: DashboardSidebarProps) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const toast = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Başarıyla çıkış yaptınız.");
    } catch {
      toast.error("Çıkış yapılırken bir hata oluştu.");
    }
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ duration: 0.2 }}
      className="fixed left-0 top-0 h-screen bg-neutral-950 border-r border-neutral-800 flex flex-col z-40"
    >
      {/* Logo */}
      <div
        className={cn("p-4 border-b border-neutral-800", isCollapsed && "px-2")}
      >
        <Link to="/dashboard" className="flex items-center gap-2">
          <Logo showText={!isCollapsed} />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;

          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                isActive
                  ? "bg-primary-500/10 text-primary-400"
                  : "text-slate-400 hover:text-slate-200 hover:bg-neutral-800/50",
                isCollapsed && "justify-center px-2"
              )}
            >
              <Icon size={20} variant={isActive ? "Bold" : "Linear"} />
              {!isCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-neutral-800 space-y-2">
        {/* Ana Sayfa Link */}
        <Link
          to="/"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-neutral-800/50 transition-all duration-200",
            isCollapsed && "justify-center px-2"
          )}
        >
          <ArrowLeft2 size={20} />
          {!isCollapsed && (
            <span className="text-sm font-medium">Ana Sayfa</span>
          )}
        </Link>

        {/* Support Link */}
        <a
          href={DISCORD_INVITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-neutral-800/50 transition-all duration-200",
            isCollapsed && "justify-center px-2"
          )}
        >
          <MessageQuestion size={20} />
          {!isCollapsed && <span className="text-sm font-medium">Destek</span>}
        </a>

        {/* User Info & Logout */}
        {user && (
          <div
            className={cn(
              "flex items-center gap-3 p-2 rounded-lg bg-neutral-900",
              isCollapsed && "justify-center"
            )}
          >
            <img
              src={user.avatarUrl}
              alt={user.username}
              className="w-8 h-8 rounded-full"
            />
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {user.username}
                </p>
              </div>
            )}
            {!isCollapsed && (
              <button
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-red-400 transition-colors"
                aria-label="Çıkış yap"
              >
                <Logout size={18} />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.aside>
  );
}
