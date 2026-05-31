#!/bin/bash

# Hatırlatıcı Uygulaması - Kurulum Scripti (Linux/Mac)

echo "========================================"
echo "Hatırlatıcı Uygulaması Kurulum"
echo "========================================"
echo ""

# Backend kurulumu
echo "[1/3] Backend kurulumu yapılıyor..."
cd backend

# Virtual environment kontrolü
if [ ! -d "venv" ]; then
    echo "Virtual environment oluşturuluyor..."
    python3 -m venv venv
fi

# Virtual environment'i aktif et
source venv/bin/activate

# Paketleri yükle
pip install -r requirements.txt

# .env kontrolü
if [ ! -f ".env" ]; then
    echo ".env dosyası oluşturuluyor..."
    cp .env.example .env
    echo "NOT: .env dosyasını düzenleyerek Database URL ve Email bilgilerini girin!"
fi

cd ..

echo ""
echo "[2/3] Frontend kurulumu yapılıyor..."
cd reminder_app

# Node modules kontrolü
if [ ! -d "node_modules" ]; then
    echo "Paketler yükleniyor..."
    npm install
fi

# .env.local kontrolü
if [ ! -f ".env.local" ]; then
    echo ".env.local dosyası oluşturuluyor..."
    cp .env.example .env.local
fi

cd ..

echo ""
echo "========================================"
echo "Kurulum Tamamlandı!"
echo "========================================"
echo ""
echo "Başlatmak için şu komutları çalıştırınız:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  uvicorn app.main:app --reload"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd reminder_app"
echo "  npm run dev"
echo ""
echo "Tarayıcı: http://localhost:3000"
echo "API Docs: http://localhost:8000/docs"
echo ""
