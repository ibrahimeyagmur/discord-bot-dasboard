import type { LogType } from "./types";

// Sınıf isimlerini birleştir
export function cn(
  ...classes: (string | boolean | undefined | null)[]
): string {
  return classes.filter(Boolean).join(" ");
}

// Tarih formatlama
export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = new Date(date);
  return d.toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    ...options,
  });
}

// Tarih ve saat formatlama
export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Göreceli zaman
export function timeAgo(date: string | Date): string {
  const now = new Date();
  const d = new Date(date);
  const seconds = Math.floor((now.getTime() - d.getTime()) / 1000);

  if (seconds < 60) return "Az önce";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} dakika önce`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} saat önce`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} gün önce`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)} hafta önce`;
  if (seconds < 31536000) return `${Math.floor(seconds / 2592000)} ay önce`;
  return `${Math.floor(seconds / 31536000)} yıl önce`;
}

// Sayı formatlama
export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

// Kısaltılmış metin
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

// URL doğrulama
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// E-posta doğrulama
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Discord kullanıcı adı doğrulama
export function isValidDiscordUsername(username: string): boolean {
  // Yeni Discord kullanıcı adı formatı (küçük harf, sayı, alt çizgi, nokta)
  const usernameRegex = /^[a-z0-9_.]{2,32}$/;
  return usernameRegex.test(username.toLowerCase());
}

// Log tipi rengi
export function getLogTypeColor(type: LogType): string {
  const colors: Record<LogType, string> = {
    info: "text-blue-400",
    warning: "text-yellow-400",
    error: "text-red-400",
    success: "text-green-400",
    moderation: "text-purple-400",
  };
  return colors[type] || "text-gray-400";
}

// Log tipi arka plan rengi
export function getLogTypeBgColor(type: LogType): string {
  const colors: Record<LogType, string> = {
    info: "bg-blue-400/10",
    warning: "bg-yellow-400/10",
    error: "bg-red-400/10",
    success: "bg-green-400/10",
    moderation: "bg-purple-400/10",
  };
  return colors[type] || "bg-gray-400/10";
}

// Rastgele ID oluştur
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

// Delay fonksiyonu (mock API için)
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Local storage helpers
export const storage = {
  get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("localStorage error:", error);
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("localStorage error:", error);
    }
  },
};

// Avatar URL oluştur (Discord CDN formatı)
export function getAvatarUrl(
  userId: string,
  avatarHash: string | null
): string {
  if (!avatarHash) {
    // Varsayılan avatar
    const defaultAvatarIndex = parseInt(userId) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${defaultAvatarIndex}.png`;
  }
  return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.png`;
}

// Sunucu ikon URL oluştur
export function getServerIconUrl(
  serverId: string,
  iconHash: string | null
): string {
  if (!iconHash) {
    return ""; // Boş döndür, bileşende varsayılan gösterilir
  }
  return `https://cdn.discordapp.com/icons/${serverId}/${iconHash}.png`;
}

// Baş harfleri al (avatar placeholder için)
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
