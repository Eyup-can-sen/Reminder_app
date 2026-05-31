# Reminder App Frontend

Next.js + TypeScript + Tailwind CSS tabanlı modern web uygulaması.

## Özellikler

- ✅ Next.js 16+ (App Router)
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ JWT Authentication
- ✅ Zustand State Management
- ✅ REST API Integration
- ✅ Responsive Design

## Hızlı Başlangıç

### 1. Paketleri Yükle

```bash
npm install
# or
yarn install
```

### 2. Ortam Değişkenlerini Ayarla

`.env.example`'dan `.env.local` dosyası oluştur:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Development Sunucusunu Başlat

```bash
npm run dev
# or
yarn dev
```

Tarayıcı: http://localhost:3000

## Proje Yapısı

```
reminder_app/
├── app/
│   ├── auth/          # Giriş ve kayıt sayfaları
│   ├── dashboard/     # Ana panel
│   ├── page.tsx       # Ana sayfa
│   ├── layout.tsx     # Root layout
│   └── globals.css
├── components/
│   ├── auth/          # Auth bileşenleri
│   ├── notes/         # Not yönetim bileşenleri
│   └── layout/        # Layout bileşenleri
├── lib/
│   ├── api/           # API client ve servisler
│   │   ├── config.ts  # API configuration
│   │   ├── client.ts  # Axios instance ve interceptors
│   │   ├── auth.ts    # Authentication API calls
│   │   └── notes.ts   # Notes ve Reminders API calls
│   ├── store/         # Zustand stores
│   │   ├── auth.ts    # Auth state
│   │   └── notes.ts   # Notes state
│   ├── types/         # TypeScript types
│   └── utils.ts       # Utility functions
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

## Sayfa Routes

- `/` - Ana sayfa
- `/auth/login` - Giriş sayfası
- `/auth/register` - Kayıt sayfası
- `/dashboard` - Ana panel (Protected)

## API Bağlantısı

Backend API'ye http://localhost:8000 adresinden bağlanır.

Ortam değişkeni: `NEXT_PUBLIC_API_URL`

## Authentication Flow

1. Kullanıcı `/auth/register` veya `/auth/login` sayfasında kimlik doğrulaması yapır
2. Backend access_token ve refresh_token döndürür
3. Tokens cookies'e kaydedilir (js-cookie)
4. Her istek için token Authorization header'ına eklenir
5. Token süresi dolunca otomatik refresh yapılır
6. Unauthorized (401) hatası alınırsa login sayfasına yönlendirilir

## State Management

### Auth Store (Zustand)

- `user` - Geçerli kullanıcı bilgileri
- `isAuthenticated` - Kimlik doğrulanma durumu
- `setUser()` - Kullanıcı ayarla
- `logout()` - Çıkış yap

### Notes Store (Zustand)

- `notes` - Notlar listesi
- `reminders` - Hatırlatmalar listesi
- `setNotes()` - Notları güncelle
- `addNote()` - Not ekle
- `updateNote()` - Notu güncelle
- `removeNote()` - Notu kaldır

## Build

```bash
npm run build
npm run start
```

## Troubleshooting

### API bağlantısı hatası

- Backend'in çalışır olduğundan emin olun
- `NEXT_PUBLIC_API_URL` ortam değişkenini kontrol edin

### Authentication hatası

- Cookies aktif olduğundan emin olun
- Browser DevTools > Storage > Cookies kontrol edin

### Tailwind CSS çalışmıyor

```bash
npm run build  # Tailwind'i rebuild et
```

## Production Deployment

```bash
npm run build
npm run start
```

Vercel'e deploy:

```bash
# package.json build script otomatik çalışır
vercel deploy
```

## Lisans

MIT License - Open Source

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
