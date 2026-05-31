# Backend - Reminder App

Python FastAPI tabanlı REST API server.

## Kurulum

### 1. Virtual Environment Oluştur

```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

### 2. Paketleri Yükle

```bash
pip install -r requirements.txt
```

### 3. PostgreSQL Kur

Windows:
- https://www.postgresql.org/download/windows/

### 4. Database Oluştur

```bash
# PostgreSQL'e bağlan
psql -U postgres

# Database oluştur
CREATE DATABASE reminder_app;
```

### 5. .env Dosyası Oluştur

`.env.example` dosyasından `.env` oluştur ve değerleri doldur:

```bash
cp .env.example .env
```

```env
DATABASE_URL=postgresql://user:password@localhost:5432/reminder_app
SECRET_KEY=your-super-secret-key-change-in-production
SENDER_EMAIL=your-email@gmail.com
SENDER_PASSWORD=your-app-password
```

### 6. Sunucuyu Çalıştır

```bash
uvicorn app.main:app --reload
```

Server: http://localhost:8000
API Docs: http://localhost:8000/docs

## Proje Yapısı

```
backend/
├── app/
│   ├── api/              # API endpoints (routes)
│   │   ├── auth.py       # Authentication endpoints
│   │   ├── users.py      # User endpoints
│   │   ├── notes.py      # Note CRUD endpoints
│   │   └── reminders.py  # Reminder CRUD endpoints
│   ├── core/
│   │   ├── config.py     # Configuration settings
│   │   ├── database.py   # Database setup
│   │   └── security.py   # Authentication/encryption
│   ├── models/
│   │   └── models.py     # SQLAlchemy models (User, Note, Reminder)
│   ├── schemas/
│   │   └── schemas.py    # Pydantic models for validation
│   ├── services/
│   │   ├── services.py   # Business logic (UserService, NoteService, etc.)
│   │   └── email_service.py # Email sending
│   ├── utils/
│   │   └── scheduler.py  # Background scheduler for reminders
│   └── main.py           # FastAPI application entry point
├── requirements.txt      # Python dependencies
├── .env.example         # Environment variables template
└── README.md
```

## API Endpoints

### Authentication
- `POST /auth/register` - Yeni kullanıcı kaydı
- `POST /auth/login` - Giriş yapma
- `POST /auth/refresh` - Token yenile

### Users
- `GET /users/me` - Geçerli kullanıcı bilgileri

### Notes
- `POST /notes` - Yeni not oluştur
- `GET /notes` - Tüm notları listele
- `GET /notes/{id}` - Spesifik notu getir
- `PUT /notes/{id}` - Notu güncelle
- `DELETE /notes/{id}` - Notu sil

### Reminders
- `POST /reminders` - Yeni hatırlatma oluştur
- `GET /reminders` - Tüm hatırlatmaları listele
- `GET /reminders/{id}` - Spesifik hatırlatmayı getir
- `PUT /reminders/{id}` - Hatırlatmayı güncelle
- `DELETE /reminders/{id}` - Hatırlatmayı sil

## Özellikler

- ✅ JWT tabanlı authentication
- ✅ Bcrypt password hashing
- ✅ PostgreSQL database
- ✅ CORS support
- ✅ Automatic email reminders
- ✅ Background scheduler
- ✅ Input validation (Pydantic)
- ✅ RESTful API design

## Güvenlik

- JWT tokens için secret key kullanılıyor
- Parolalar bcrypt ile hashlanıyor
- CORS middleware aktif
- Input validation Pydantic ile yapılıyor
- Environment variables kullanarak sensitive data protege edilmiş

## Geliştirme

```bash
# Development server (auto-reload)
uvicorn app.main:app --reload

# Production
gunicorn app.main:app -w 4
```

## Troubleshooting

### Database Connection Error
- PostgreSQL'in kurulu ve çalışır durumda olduğunu kontrol et
- DATABASE_URL'nin doğru olduğundan emin ol

### Email Gönderme Hatası
- Gmail kullanıyorsan, "App passwords" oluştur
- SMTP_PORT ve SENDER_PASSWORD'ün doğru olduğundan emin ol

## Lisans

MIT License - Açık kaynak
