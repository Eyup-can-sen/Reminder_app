# 📬 Hatırlatıcı Uygulaması (Reminder App)

Notlarınızı yazın, hatırlatma tarihleri belirleyin ve otomatik email hatırlatmalarını alın!

Modern web teknolojileriyle inşa edilen, açık kaynak kodlu, güvenli bir hatırlatıcı uygulaması.

## 🚀 Özellikler

- ✅ **Basit Arayüz** - Türkçe, sade ve kullanıcı dostu
- 📝 **Not Yönetimi** - Notlar oluşturun, düzenleyin, silin
- ⏰ **Akıllı Hatırlatmalar** - Belirlenen tarih ve saatlerde otomatik email
- 📧 **Email Bildirimler** - Kayıtlı email adresine hatırlatmalar
- 🔒 **Güvenli** - JWT authentication, bcrypt şifre hashleme
- 🔗 **REST API** - Tam API dokumentasyonu
- 📱 **Responsive Design** - Mobil, tablet, desktop
- ♻️ **Open Source** - MIT License

## 🏗️ Teknoloji Stack

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client

### Backend
- **FastAPI** - Python web framework
- **SQLAlchemy** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **APScheduler** - Background jobs
- **aiosmtplib** - Email sending

## 📦 Kurulum

### Gereksinimler

- Node.js 18+
- Python 3.10+
- PostgreSQL 12+

### 1. Repository'yi Clone Et

```bash
git clone https://github.com/yourusername/Reminder_app.git
cd Reminder_app
```

### 2. Backend Kurulumu

```bash
cd backend

# Virtual environment oluştur
python -m venv venv

# Virtual environment'i aktif et
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

# Paketleri yükle
pip install -r requirements.txt

# .env dosyası oluştur
cp .env.example .env

# .env'yi düzenle ve PostgreSQL bilgilerini gir
# DATABASE_URL=postgresql://user:password@localhost:5432/reminder_app
# SECRET_KEY=change-this-to-random-secret-key
# SENDER_EMAIL=your-email@gmail.com
# SENDER_PASSWORD=your-app-password

# Backend sunucusunu başlat
uvicorn app.main:app --reload
```

Backend API: http://localhost:8000

### 3. Frontend Kurulumu

```bash
cd reminder_app

# Paketleri yükle
npm install

# .env.local dosyası oluştur
cp .env.example .env.local

# Development sunucusunu başlat
npm run dev
```

Frontend: http://localhost:3000

## 🔧 Konfigürasyon

### Backend - .env

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/reminder_app

# JWT
SECRET_KEY=your-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Email (Gmail örneği)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=your-email@gmail.com
SENDER_PASSWORD=your-app-password  # Gmail App Password

# CORS
CORS_ORIGINS=["http://localhost:3000"]

# Frontend
FRONTEND_URL=http://localhost:3000
```

**Gmail ile Email Gönderme Kurulumu:**
1. https://myaccount.google.com/apppasswords adresine git
2. 16 karakterli app password oluştur
3. `SENDER_PASSWORD`'a yapıştır

### Frontend - .env.local

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📚 API Endpoints

Detaylı API dokumentasyonu: http://localhost:8000/docs

### Authentication
```
POST   /auth/register       # Yeni kullanıcı kaydı
POST   /auth/login          # Giriş yapma
POST   /auth/refresh        # Token yenile
```

### Users
```
GET    /users/me            # Mevcut kullanıcı bilgileri
```

### Notes
```
POST   /notes               # Yeni not oluştur
GET    /notes               # Tüm notları listele
GET    /notes/{id}          # Spesifik notu getir
PUT    /notes/{id}          # Notu güncelle
DELETE /notes/{id}          # Notu sil
```

### Reminders
```
POST   /reminders           # Yeni hatırlatma oluştur
GET    /reminders           # Tüm hatırlatmaları listele
GET    /reminders/{id}      # Spesifik hatırlatmayı getir
PUT    /reminders/{id}      # Hatırlatmayı güncelle
DELETE /reminders/{id}      # Hatırlatmayı sil
```

## 📂 Proje Yapısı

```
Reminder_app/
├── backend/                  # Python FastAPI sunucusu
│   ├── app/
│   │   ├── api/             # API routes
│   │   ├── core/            # Configuration, Security
│   │   ├── models/          # SQLAlchemy models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Scheduler, Utils
│   │   └── main.py          # FastAPI app
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
│
├── reminder_app/             # Next.js frontend
│   ├── app/
│   │   ├── auth/            # Login, Register pages
│   │   ├── dashboard/       # Main dashboard
│   │   ├── page.tsx         # Home page
│   │   └── layout.tsx       # Root layout
│   ├── components/
│   │   ├── notes/           # Note components
│   │   ├── auth/            # Auth components
│   │   └── layout/          # Layout components
│   ├── lib/
│   │   ├── api/             # API clients
│   │   ├── store/           # Zustand stores
│   │   └── types/           # TypeScript types
│   ├── public/
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
└── README.md
```

## 🚀 Deployment

### Backend (Python/Gunicorn)

```bash
# Production build
pip install gunicorn
gunicorn app.main:app -w 4 --bind 0.0.0.0:8000
```

### Frontend (Vercel, Railway, Netlify)

```bash
npm run build
npm run start
```

Vercel'e otomatik deploy:
```bash
vercel deploy
```

## 🔐 Güvenlik

- ✅ JWT tabanlı authentication
- ✅ Bcrypt password hashing
- ✅ CORS protection
- ✅ Input validation (Pydantic)
- ✅ Environment variables
- ✅ Secure password requirements

## 🐛 Troubleshooting

### PostgreSQL Bağlantı Hatası

```bash
# PostgreSQL'in çalışır olup olmadığını kontrol et
psql -U postgres

# Veritabanını oluştur
CREATE DATABASE reminder_app;
```

### Email Gönderme Hatası

- SMTP_SERVER ve SMTP_PORT kontrol et
- Gmail App Password kullandığından emin ol
- Güvenlik duvarı ayarlarını kontrol et

### Frontend API Bağlantısı Hatası

- Backend'in çalışır olduğundan emin ol: `http://localhost:8000`
- `NEXT_PUBLIC_API_URL` ortam değişkenini kontrol et
- CORS ayarlarını backend .env'de kontrol et

## 📝 Geliştirme

### Backend Geliştirme

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --log-level debug
```

### Frontend Geliştirme

```bash
cd reminder_app
npm run dev -- --turbopack
```

### Database Migration (Alembic)

```bash
# Yeni migration oluştur
alembic revision --autogenerate -m "migration name"

# Migration'ı uygula
alembic upgrade head
```

## 🤝 Katkıda Bulunma

1. Fork et
2. Feature branch oluştur (`git checkout -b feature/amazing-feature`)
3. Commit et (`git commit -m 'Add amazing feature'`)
4. Push et (`git push origin feature/amazing-feature`)
5. Pull Request aç

## 📄 Lisans

Bu proje MIT License altında açık kaynak kodludur. [LICENSE](LICENSE) dosyasına bakın.

## 📞 İletişim

- GitHub Issues: https://github.com/yourusername/Reminder_app/issues
- Email: your-email@example.com

## 🙏 Teşekkürler

Bu projeyi oluşturmamı sağlayan açık kaynak topluluğuna teşekkürler!

---

**Başlamaya hazır mısınız?** Ana kurulum bölümündeki adımları izleyin! 🎉
