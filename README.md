# 📍 Mapa Serwisu - Wiktoria Paszkiewicz Portfolio

## 🏠 Struktura Stron

```
portfolio/
│
├── 📄 index.html (STRONA GŁÓWNA)
│   ├── 🎨 index.css
│   └── 🔗 Nawigacja do wszystkich podstron
│
├── 🎬 PROJEKTY
│   ├── projekty.html (Lista wszystkich projektów)
│   │   ├── 🎨 projekty.css
│   │   ├── 🎨 pages.css (style wspólne)
│   │   └── 🔗 Linki do pojedynczych projektów
│   │
│   └── projekt.html (Strona pojedynczego projektu)
│       ├── 🎨 projekt.css
│       ├── 🎨 projekt-base.css
│       └── 🎨 pages.css
│
├── 👤 BIO
│   ├── bio.html
│   ├── 🎨 bio.css
│   └── 🎨 pages.css
│
├── 📋 CV
│   ├── cv.html
│   ├── 🎨 cv.css
│   └── 🎨 pages.css
│
├── 🌍 ENGLISH
│   ├── en.html
│   ├── 🎨 en.css
│   └── 🎨 pages.css
│
├── 📢 MANIFESTO
│   ├── manifesto.html
│   ├── 🎨 manifesto.css
│   └── 🎨 pages.css
│
├── 📞 KONTAKT
│   ├── contact.html
│   └── 🎨 pages.css
│
├── 🎨 Materiały i Obrazy
│   ├── index_materiały/ (folder)
│   ├── tło_projekty.jpg
│   ├── tło_bio.jpg
│   ├── tło_cv.jpg
│   ├── podpis.png
│   └── ... inne zdjęcia
│
└── 📄 README.md (ten plik)
```

---

## 🔗 Schemat Nawigacji

### Pasek Nawigacji (dostępny na wszystkich stronach):
```
[eng] [wp] [projekty] [cv] [bio] [manifesto]
  │     │      │       │     │        │
  │     │      │       │     │        └─→ manifesto.html
  │     │      │       │     └──────────→ bio.html
  │     │      │       └────────────────→ cv.html
  │     │      └──────────────────────→ projekty.html
  │     └──────────────────────────────→ index.html (HOME)
  └──────────────────────────────────→ en.html
```

---

## 📄 Szczegól Poszczególnych Stron

### 🏠 **index.html** (Strona główna)
- **Kolory:** Niebieski pasek nagłówka + żółte teksty
- **Zawartość:**
  - Logo Hierofania TV
  - Imię i nazwisko
  - Portret artystki
  - Przycisk do piosenki
  - Intro text
  - Karuzela 2 wybranych projektów
  - Background reveal (możliwość scrollowania na dół)

### 🎬 **projekty.html** (Lista projektów)
- **Kolory:** Żółte tło + czarny tekst
- **Layout:**
  - Lewa kolumna: Panel lat (2026, 2025, 2024, 2023)
  - Prawa kolumna: Karty projektów z polami edycji
- **Funkcje:**
  - Kliknięcie na rok rozwiwa listę projektów
  - Każdy projekt ma własną kartę z danymi

### 👤 **bio.html** (O artystce)
- **Kolory:** Fioletowy/różowy pasek
- **Zawartość:**
  - Biografia artystki
  - Informacje osobiste

### 📋 **cv.html** (Curriculum vitae)
- **Kolory:** Czarny pasek nagłówka + czerwone teksty
- **Zawartość:**
  - Doświadczenie zawodowe
  - Edukacja
  - Umiejętności

### 🌍 **en.html** (English Version)
- **Kolory:** Niebieskie tło
- **Zawartość:**
  - Angielska wersja strony głównej

### 📢 **manifesto.html** (Manifest artystki)
- **Kolory:** Zielony pasek
- **Zawartość:**
  - Manifest/deklaracja artystyczna

### 📞 **contact.html** (Kontakt) - OPCJONALNIE
- Formularz kontaktowy
- Dane kontaktowe

### 🎬 **projekt.html** (Szczegóły pojedynczego projektu)
- Strona dla każdego projektu
- Zawiera pełny opis, zdjęcia, video itp.

---

## 🎨 Pliki CSS

| Plik CSS | Zastosowanie |
|----------|--------------|
| **index.css** | Strona główna (index.html) |
| **pages.css** | Style wspólne dla wszystkich podstron |
| **projekty.css** | Layout listy projektów |
| **projekt.css** | Pojedynczy projekt |
| **projekt-base.css** | Styles bazowe dla projektów |
| **bio.css** | Strona bio |
| **cv.css** | Strona CV |
| **manifesto.css** | Strona manifestu |
| **en.css** | Strona angielska |

---

## 🖼️ Materiały Graficzne

### Folder: `index_materiały/`
Zawiera:
- `hierofania_tv_logo_crop.png`
- `hierofania_tv_napis.png`
- `imie_nazwisko.gif`
- `imie_nazwisko_po.png`
- `zdj_prof.jpg`
- `upadek_ikony.gif`
- `ranking_artystów.png`
- `muzyka.mp3`
- `tło.jpg`

### Tła:
- `tło_projekty.jpg` - Tło strony projektów
- `tło_bio.jpg` - Tło strony bio
- `tło_cv.jpg` - Tło strony CV

---

## 🔄 Flow Nawigacji

```
START (index.html)
│
├─→ eng.html ─────────────────┐
│                               │
├─→ projekty.html ────────────→ projekt.html (dla każdego projektu)
│
├─→ cv.html
│
├─→ bio.html
│
├─→ manifesto.html
│
└─→ contact.html (jeśli potrzebny)
```

---

## ✅ Stan Realizacji

- [x] Strona główna (index.html)
- [x] Lista projektów (projekty.html) - ZMODYFIKOWANA z polami edycji
- [x] Szablon projektu (projekt.html)
- [x] Strona bio (bio.html)
- [x] Strona CV (cv.html)
- [x] Wersja angielska (en.html)
- [x] Manifest (manifesto.html)
- [ ] Strona kontaktu (contact.html) - DO ZROBIENIA
- [ ] Ikona favicon
- [ ] Open Graph meta tagi

---

## 🚀 Jak Używać

1. Wszystkie strony są już linkami w nawigacji
2. Możesz edytować zawartość każdej strony
3. Style są centralizowane w plikach CSS
4. Tła są responsywne
5. Karty projektów dostosowują się do zawartości

---

## 📱 Responsywność

- Mobile: Layout zmienia się poniżej 980px/900px
- Tablet: Dostosowanie rozmiarów czcionek i spacji
- Desktop: Pełny layout z sidebar'em

---

**Ostatnia aktualizacja:** 2026-06-04  
**Wersja:** 1.0
