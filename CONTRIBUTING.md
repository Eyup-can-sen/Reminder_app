# 🤝 Katkıda Bulunma Rehberi

Hatırlatıcı Uygulaması'na katkıda bulunmak istediğiniz için teşekkürler! Bu belge sizin için katkı sürecini açıklar.

## 🎯 Katkı Türleri

Şu şekillerde yardımcı olabilirsiniz:

- **🐛 Bug Raporlama** - Hataları bulup raporla
- **✨ Yeni Özellikler** - Fikirler ve implementasyonlar
- **📚 Belgeleme** - README'ler ve tutoriallar
- **🎨 UI/UX İyileştirmeleri** - Tasarım ve kullanıcı deneyimi
- **⚡ Performans** - Hız ve optimizasyon
- **🔒 Güvenlik** - Güvenlik iyileştirmeleri

## 📋 Başlamadan Önce

1. **Repository'i Fork Et**
   ```bash
   GitHub web arayüzüne git → "Fork" düğmesine tıkla
   ```

2. **Clone Et**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Reminder_app.git
   cd Reminder_app
   ```

3. **Remote Repository'yi Ekle**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/Reminder_app.git
   ```

4. **Development Branch'i Oluştur**
   ```bash
   git checkout -b feature/your-feature-name
   # veya bug fix için
   git checkout -b bugfix/bug-description
   ```

## 🔧 Geliştirme Kurulumu

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# .env dosyasını kendi bilgilerinle doldur
uvicorn app.main:app --reload
```

### Frontend Setup
```bash
cd reminder_app
npm install
cp .env.example .env.local
npm run dev
```

## 💻 Kodlama Standartları

### Backend (Python)
- **PEP 8** standardını takip et
- Type hints kullan: `def get_user(user_id: int) -> User:`
- Docstrings ekle: """Function description."""
- Functions 50 satırı geçmemeli
- Değişken isimleri anlamlı olmalı

```python
# ✅ İyi
def create_user(db: Session, user_data: UserCreate) -> User:
    """Create a new user in database."""
    hashed_pwd = hash_password(user_data.password)
    db_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_pwd
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# ❌ Kötü
def cu(db, ud):
    h = hash_password(ud.password)
    u = User(username=ud.username, email=ud.email, hashed_password=h)
    db.add(u)
    db.commit()
    return u
```

### Frontend (TypeScript/React)
- **Functional Components** kullan
- TypeScript type'larını tanımla
- React hooks best practices'i takip et
- Component'leri küçük tutun (SRP)
- `.tsx` uzantısı kullan (template içinse)

```typescript
// ✅ İyi
interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => Promise<void>;
  isLoading?: boolean;
}

export default function NoteCard({
  note,
  onDelete,
  isLoading = false,
}: NoteCardProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(note.id);
    } finally {
      setDeleting(false);
    }
  };

  return <div>...</div>;
}

// ❌ Kötü
export default function NoteCard(props) {
  const [d, setD] = useState(false);
  
  const hd = async () => {
    setD(true);
    await props.onDelete(props.note.id);
    setD(false);
  };
  
  return <div>...</div>;
}
```

## 🧪 Testing

### Backend Tests (Yakında)
```bash
cd backend
pytest tests/
```

### Frontend Tests (Yakında)
```bash
cd reminder_app
npm test
```

## 📝 Commit Mesajları

Conventional Commits'i takip et:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type'lar
- `feat`: Yeni özellik
- `fix`: Bug fix
- `docs`: Belgeleme
- `style`: Code formatting
- `refactor`: Kod yeniden düzenlemesi
- `perf`: Performans iyileştirmesi
- `test`: Test eklemesi
- `chore`: Dependency güncellemesi

### Örnek Commit Mesajları
```
✅ feat(auth): JWT token refresh endpoint ekle

Backend'e otomatik token refresh özelliği eklendi.
Token süresi dolduğunda istemci yeni token alabilir.

Fixes #123
```

```
🐛 fix(notes): Notu silme sırasında hatırlatma da silinsin

Note silindiğinde ilişkili reminder'ı da silmek için
cascade delete ekledim.

Fixes #456
```

## 📤 Pull Request Süreci

### 1. Son Değişiklikleri Sync Et
```bash
git fetch upstream
git rebase upstream/main
```

### 2. Push Et
```bash
git push origin feature/your-feature-name
```

### 3. Pull Request Oluştur
- GitHub web arayüzünde "Compare & pull request" tıkla
- Şablona uygun PR açıklaması yaz
- İlgili issue'yu link et (fixes #123)

### PR Açıklaması Şablonu
```markdown
## 📝 Açıklama
Bu PR şunları yapıyor:
- Feature X'i ekledi
- Bug Y'yi düzeltti
- Z'yi iyileştirdi

## 🔗 İlişkili Issues
Fixes #123

## ✅ Checklist
- [ ] Kodum best practices'i takip ediyor
- [ ] Yeni feature'a test ekledim
- [ ] Belgeleme güncelledim
- [ ] Commit mesajları anlamlı

## 📸 Screenshots (UI değişikliği için)
Eski:
[screenshot]

Yeni:
[screenshot]
```

## 👀 Code Review Süreci

1. **Maintainers**'lar kodunuzu review edecekler
2. Değişiklik istenir ise, istenen değişiklikleri yap
3. Re-request review'ı tıkla
4. Approved olduktan sonra merge edilecektir

## 🚫 PR Kabul Edilmeyecek Durumlar

- ❌ Testler geçmiyorsa
- ❌ Code style uymuşsa
- ❌ Type errors varsa
- ❌ Lint hatası varsa
- ❌ Belgeleme eksikse
- ❌ Breaking change'ler açıklanmamışsa

## 📚 Dosya Yapısı Rehberi

### Yeni Backend Feature'i Ekler misin?

```
backend/app/
├── models/models.py          ← Database model ekle
├── schemas/schemas.py        ← Pydantic schema ekle
├── api/new_feature.py        ← Route ekle (yeni dosya)
└── services/services.py      ← Business logic ekle
```

### Yeni Frontend Component'i Ekler misin?

```
reminder_app/
├── components/feature/
│   ├── FeatureName.tsx       ← Component
│   └── index.ts              ← Export
├── lib/api/feature.ts        ← API calls (gerek duyarsa)
└── app/feature/page.tsx      ← Page (gerek duyarsa)
```

## 🔐 Güvenlik Raporlaması

Bir güvenlik sorunu bulursan:
1. **GitHub'da issue açma!**
2. Doğrudan maintainer'a email gönder
3. Sorunu detaylı describe et

## 📞 İletişim

- **Questions**: GitHub Discussions (yakında)
- **Ideas**: GitHub Issues'da `discussion` label'ı ile
- **Bugs**: GitHub Issues'da `bug` label'ı ile

## 📖 Yardımcı Kaynaklar

- [Git Workflow](https://git-scm.com/book/en/v2)
- [Python Best Practices](https://pep8.org/)
- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/)

## ✨ Katkıda Bulunanlar

Tüm katkıda bulunanlara teşekkür ederiz! [CONTRIBUTORS.md](CONTRIBUTORS.md) dosyasını kontrol et.

## 📜 Lisans

Bu proje MIT License altında açık kaynak kodludur. Katkıda bulunarak bu lisansı kabul etmiş olursun.

---

**Bir sorun mu? Sorma çekinme! 🙌**

Mutlu katkılarını bekliyoruz!
