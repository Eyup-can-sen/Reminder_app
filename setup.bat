@echo off
REM Hatırlatıcı Uygulaması - Kurulum Scripti (Windows)

echo ========================================
echo Hatirlatici Uygulamasi Kurulum
echo ========================================
echo.

REM Backend kurulumu
echo [1/3] Backend kurulumu yapiliyor...
cd backend

REM Virtual environment kontrolü
if not exist venv (
    echo Virtual environment olusturuluyor...
    python -m venv venv
)

REM Virtual environment'i aktif et
call venv\Scripts\activate.bat

REM Paketleri yükle
pip install -r requirements.txt

REM .env kontrolü
if not exist .env (
    echo .env dosyasi olusturuluyor...
    copy .env.example .env
    echo NOT: .env dosyasini duzenleyerek Database URL ve Email bilgilerini girin!
)

cd ..

echo.
echo [2/3] Frontend kurulumu yapiliyor...
cd reminder_app

REM Node modules kontrolü
if not exist node_modules (
    echo Paketler yukleniyor...
    call npm install
)

REM .env kontrolü
if not exist .env.local (
    echo .env.local dosyasi olusturuluyor...
    copy .env.example .env.local
)

cd ..

echo.
echo ========================================
echo Kurulum Tamamlandi!
echo ========================================
echo.
echo Baslatmak icin su komutlari calistiriniz:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   venv\Scripts\activate
echo   uvicorn app.main:app --reload
echo.
echo Terminal 2 (Frontend):
echo   cd reminder_app
echo   npm run dev
echo.
echo Tarayici: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
pause
