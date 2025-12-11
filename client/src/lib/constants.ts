import type { FaqItem } from "./types";

export const APP_NAME = "IDev";
export const APP_DESCRIPTION =
  "Discord sunucunu akıllı otomasyonlarla yönetecek panel";
export const DISCORD_INVITE_URL = "https://discord.com/users/1390739558085300264";
export const BOT_INVITE_URL =
  "https://discord.com/oauth2/authorize?client_id=botid&permissions=8&scope=bot%20applications.commands";

export const NAV_LINKS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "SSS", href: "/faq" },
  { label: "İletişim", href: "/contact" },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Discord ile Giriş Yap",
    description: "Discord hesabınla güvenli bir şekilde giriş yap.",
    icon: "Login",
  },
  {
    step: 2,
    title: "Sunucunu Seç",
    description: "Yönetici olduğun sunuculardan birini seç ve botu ekle.",
    icon: "Server",
  },
  {
    step: 3,
    title: "Sistemleri Ayarla",
    description: "Hoşgeldin, oto-rol ve diğer sistemleri yapılandır.",
    icon: "Setting2",
  },
] as const;

export const TRUST_STATS = [
  { label: "Aktif Sunucu", value: "1,200+" },
  { label: "Toplam Kullanıcı", value: "50,000+" },
  { label: "İşlenen Komut", value: "1M+" },
  { label: "Çalışma Süresi", value: "%99.9" },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "1",
    question: "Botu sunucuya nasıl eklerim?",
    answer:
      'Discord hesabınızla giriş yaptıktan sonra, dashboard\'dan sunucunuzu seçip "Botu Ekle" butonuna tıklayın.',
  },
  {
    id: "2",
    question: "Bot hangi özellikleri sunuyor?",
    answer:
      "Hoşgeldin & Veda mesajları, Oto-Rol, Oto-Cevap ve SA-AS sistemleri mevcut.",
  },
  {
    id: "3",
    question: "Bot ücretsiz mi?",
    answer: "Evet, bot tamamen ücretsizdir.",
  },
  {
    id: "4",
    question: "Destek nasıl alabilirim?",
    answer: "Discord sunucumuza katılarak destek alabilirsiniz.",
  },
];

export const FOOTER_LINKS = {
  product: [
    { label: "Özellikler", href: "/#features" },
    { label: "SSS", href: "/faq" },
  ],
  legal: [
    { label: "Kullanım Şartları", href: "/terms" },
    { label: "Gizlilik Politikası", href: "/privacy" },
  ],
  support: [
    { label: "İletişim", href: "/contact" },
    { label: "Discord Sunucusu", href: DISCORD_INVITE_URL },
  ],
} as const;
