# 🚀 Hatırlatıcı Uygulaması - Başlangıç Kılavuzu

Bu belge, **Hatırlatıcı Uygulaması**'nı ayarlayıp çalıştırmak için adım adım talimatlar sağlar.

## ⚡ Hızlı Başlangıç (5 dakika)

### Windows Kullanıcıları

```bash
# 1. Repository'i clone et
git clone https://github.com/yourusername/Reminder_app.git
cd Reminder_app

# 2. Setup script'ini çalıştır
setup.bat

# 3. PostgreSQL veritabanını oluştur
psql -U postgres
CREATE DATABASE reminder_app;
\q

# 4. Backend ve .env dosyasını yapılandır
cd backend
# .env dosyasını aç ve şu bilgileri gir:
# DATABASE_URL=postgresql://postgres:password@localhost:5432/reminder_app
# SECRET_KEY=super-secret-key-change-in-production
# SENDER_EMAIL=your-email@gmail.com
# SENDER_PASSWORD=your-app-password

# 5. Backend'i başlat (Terminal 1)
venv\Scripts\activate
uvicorn app.main:app --reload
# http://localhost:8000 çalışır

# 6. Frontend'i başlat (Terminal 2)
cd reminder_app
npm run dev
# http://localhost:3000 çalışır
```

### Linux/Mac Kullanıcıları

```bash
# 1. Repository'i clone et
git clone https://github.com/yourusername/Reminder_app.git
cd Reminder_app

# 2. Setup script'ini çalıştır
chmod +x setup.sh
./setup.sh

# 3. PostgreSQL veritabanını oluştur
psql -U postgres
CREATE DATABASE reminder_app;
\q

# 4. Backend ve .env dosyasını yapılandır
cd backend
# .env dosyasını aç ve şu bilgileri gir:
# DATABASE_URL=postgresql://postgres:password@localhost:5432/reminder_app
# SECRET_KEY=super-secret-key-change-in-production
# SENDER_EMAIL=your-email@gmail.com
# SENDER_PASSWORD=your-app-password

# 5. Backend'i başlat (Terminal 1)
source venv/bin/activate
uvicorn app.main:app --reload
# http://localhost:8000 çalışır

# 6. Frontend'i başlat (Terminal 2)
cd reminder_app
npm run dev
# http://localhost:3000 çalışır
```

## 📋 Detaylı Kurulum Adımları

### 1. Gereksinimler

- **Node.js**: 18+ (https://nodejs.org/)
- **Python**: 3.10+ (https://www.python.org/)
- **PostgreSQL**: 12+ (https://www.postgresql.org/)
- **Git**: (https://git-scm.com/)

Versiyonları kontrol et:
```bash
node --version
python --version
psql --version
```

### 2. PostgreSQL Kurulumu ve Yapılandırması

#### Windows
1. https://www.postgresql.org/download/windows/ adresinden indir
2. Kurulum sırasında:
   - Password: Not etmeyi unutma (superuser password)
   - Port: 5432 (varsayılan)
3. İnstallation Complete'de PgAdmin check'ini kapat

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

#### Mac
```bash
brew install postgresql
brew services start postgresql
```

### 3. Veritabanı Oluştur

```bash
# PostgreSQL'e bağlan
psql -U postgres

# Veritabanı oluştur
CREATE DATABASE reminder_app;

# Bağlantıyı kapat
\q
```

### 4. Backend Kurulumu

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
```

### 5. .env Dosyasını Yapılandır (Backend)

`.env` dosyasını metin editörüyle aç ve şunları düzenle:

```env
# Database bağlantısı (zorunlu)
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/reminder_app

# JWT Secret (production'da değiştir)
SECRET_KEY=super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Email ayarları (zorunlu)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=your-email@gmail.com
SENDER_PASSWORD=your-app-password

# CORS (production'da değiştir)
CORS_ORIGINS=["http://localhost:3000"]

FRONTEND_URL=http://localhost:3000
```

### 6. Gmail App Password Oluştur (Email için)

1. Google Account'a git: https://myaccount.google.com/
2. Solda "Security" seçeneğine tıkla
3. "App passwords" bölümüne git
4. App'i seç: Mail, Device'i seç: Windows PC (veya diğeri)
5. 16 karakterli password'ü kopyala
6. `.env` dosyasında `SENDER_PASSWORD` olarak yapıştır

**Not**: Gmail'de 2FA etkinleştirilmiş olması gerekir!

### 7. Backend'i Başlat

```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
uvicorn app.main:app --reload
```

**Beklenen çıktı:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

API Docs: http://localhost:8000/docs

### 8. Frontend Kurulumu

Yeni terminal açarak:

```bash
cd reminder_app

# Paketleri yükle
npm install

# .env.local dosyası oluştur
cp .env.example .env.local
```

### 9. .env.local Dosyasını Yapılandır (Frontend)

`.env.local` dosyasında:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 10. Frontend'i Başlat

```bash
npm run dev
```

**Beklenen çıktı:**
```
  ▲ Next.js 16.1.6
  - Local:        http://localhost:3000
```

Tarayıcı otomatik açılacak. Eğer açılmazsa: http://localhost:3000

## ✅ Test Etme

### 1. Ana Sayfayı Ziyaret Et
- http://localhost:3000
- "Giriş Yapın" ve "Kaydol" düğmelerini gör

### 2. Kayıt Ol
- http://localhost:3000/auth/register
- Test kullanıcısı oluştur:
  - Username: `testuser`
  - Email: `test@example.com`
  - Password: `TestPassword123`
- "Kaydol" düğmesine tıkla

### 3. Giriş Yap
- http://localhost:3000/auth/login
- Yeni oluşturulan hesapla giriş yap

### 4. Not Ekle
- Dashboard'da "+ Yeni Not Ekle" tıkla
- Not ekle: "Çalışma Takvimi", "Öğle yemeğini hazırla"
- "Not Oluştur" tıkla

### 5. Hatırlatma Ekle
- Oluşturulan nota "Hatırlatma Ekle" tıkla
- Gelecek bir tarih seç (örn: yarın)
- "Hatırlatma Ekle" tıkla

### 6. API'yi Test Et
- http://localhost:8000/docs
- Swagger UI görmelisin
- "Authorize" tıkla ve access token yapıştır

## 🐛 Yaygın Sorunlar ve Çözümleri

### "psql: role 'postgres' does not exist"
```bash
# Windows: Services'te PostgreSQL'i başlat
# Linux: sudo systemctl start postgresql
```

### "Can't connect to database"
```bash
# DATABASE_URL'yi kontrol et
psql -U postgres -h localhost -d reminder_app
```

### "SMTP connection error"
```bash
# SENDER_EMAIL ve SENDER_PASSWORD'u kontrol et
# Gmail App Password'ü düzgün gir (alanlar arasında boşluk olmasın)
# 2FA etkin olup olmadığını kontrol et
```

### "Module not found" hatası
```bash
# Backend
pip install -r requirements.txt --force-reinstall

# Frontend
rm -rf node_modules package-lock.json
npm install
```

### "CORS error"
```env
# Backend/.env dosyasında CORS_ORIGINS'i kontrol et
CORS_ORIGINS=["http://localhost:3000"]
```

### Next.js dev server çalışmıyor
```bash
cd reminder_app
npm cache clean --force
npm install
npm run dev
```

## 📚 Faydalı Komutlar

### Backend
```bash
# Tests çalıştır (henüz yazılmadı)
pytest

# Database migrations (Alembic kurulduğunda)
alembic upgrade head
alembic downgrade -1

# Production build
gunicorn app.main:app -w 4
```

### Frontend
```bash
# Production build
npm run build
npm run start

# Lint
npm run lint

# Type checking
tsc --noEmit
```

## 🚀 Production Deployment

### Docker ile (Önerilir)

```bash
# Kurulumu tamamladıktan sonra
docker-compose up -d

# http://localhost:3000 ve http://localhost:8000
```

### Manual Deployment

```bash
# Backend
cd backend
pip install gunicorn
gunicorn app.main:app -w 4 --bind 0.0.0.0:8000

# Frontend
cd reminder_app
npm run build
npm run start
```

## 📞 Yardım ve Destek

- **Sorunlar**: GitHub Issues: https://github.com/yourusername/Reminder_app/issues
- **Belgeler**: Proje README.md dosyasını oku
- **API Docs**: http://localhost:8000/docs

## ✨ Başarılar!

Artık uygulamayı kullanmaya başlayabilirsin. İlk hatırlatmanız alıncaya kadar birkaç dakika bekleyin (background scheduler her dakika kontrol eder).

Eğer herhangi bir sorun yaşarsan, yukarıdaki "Yaygın Sorunlar" bölümüne bak veya GitHub'da issue aç!

---

**Happy Reminding! 🎉**
