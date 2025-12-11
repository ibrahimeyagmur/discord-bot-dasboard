# IDev - Discord Bot Dashboard

Discord sunucularını yönetmek için modern bir web paneli.

## Özellikler

- **Hoşgeldin & Veda Sistemi** - Yeni üyeleri karşıla, ayrılanlara veda et
- **Oto-Rol Sistemi** - Kullanıcılara ve botlara otomatik rol ver
- **Oto-Cevap Sistemi** - Belirli kelimelere otomatik yanıt ver (50 kural limiti)
- **SA-AS Sistemi** - Selamlaşmalara otomatik yanıt ver

## Teknolojiler

### Frontend
- React + TypeScript
- Vite
- TailwindCSS
- Framer Motion

### Backend
- Node.js + Express
- Discord.js
- Passport (Discord OAuth2)
- CroxyDB

## Kurulum

### 1. Repoyu klonla
```bash
git clone https://github.com/username/idev-discord-bot.git
cd idev-discord-bot
```

### 2. Backend kurulumu
```bash
cd server
npm install
cp .env.example .env
```

`.env` dosyasını düzenle:
```
DISCORD_CLIENT_ID=your_client_id
DISCORD_CLIENT_SECRET=your_client_secret
DISCORD_BOT_TOKEN=your_bot_token
PORT=3001
SESSION_SECRET=random_secret
CLIENT_URL=http://localhost:5173
```

### 3. Frontend kurulumu
```bash
cd ../client
npm install
cp .env.example .env
```

### 4. Discord Developer Portal
1. https://discord.com/developers/applications adresine git
2. Yeni uygulama oluştur
3. OAuth2 > Redirects: `http://localhost:3001/api/auth/discord/callback`
4. Bot oluştur ve token'ı kopyala

### 5. Çalıştır
```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm run dev
```

## Lisans

MIT
