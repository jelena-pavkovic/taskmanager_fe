# 📋 Task Manager — Frontend

Korisnički interfejs za aplikaciju za upravljanje zadacima, izgrađen sa Next.js-om. Komunicira sa Spring Boot backend API-jem i pruža intuitivno iskustvo za kreiranje, pregled i upravljanje zadacima.

---

## 🛠️ Tehnološki stack

| Tehnologija | Verzija |
|---|---|
| Next.js | Latest |
| JavaScript | ES6+ |
| CSS / Tailwind CSS | ✅ |
| Node.js | 18+ |

---

## 🚀 Pokretanje projekta

### Preduslovi

- Node.js 18+
- npm / yarn / pnpm
- Pokrenut [taskmanager_be](https://github.com/jelena-pavkovic/taskmanager_be) backend

### Instalacija

```bash
# Kloniranje repozitorijuma
git clone https://github.com/jelena-pavkovic/taskmanager_fe.git
cd taskmanager_fe

# Instalacija zavisnosti
npm install
```

### Konfiguracija

Kreiraj `.env.local` fajl u root direktorijumu i dodaj URL backend-a:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### Pokretanje razvojnog servera

```bash
npm run dev
```

Aplikacija će biti dostupna na: [http://localhost:3000](http://localhost:3000)

### Build za produkciju

```bash
npm run build
npm run start
```

---

## ✨ Funkcionalnosti

- 🔐 Prijava i registracija korisnika
- ✅ Kreiranje, pregled i ažuriranje zadataka
- 🗑️ Brisanje zadataka
- 📱 Responzivan dizajn

---

## 🔗 Povezani repozitorijumi

- **Backend:** [taskmanager_be](https://github.com/jelena-pavkovic/taskmanager_be)

---


## 👩‍💻 Autor

[jelena-pavkovic](https://github.com/jelena-pavkovic)

## Status

Školski projekat.
