# Trip Plan – Łeba + Kołobrzeg (PWA)

Publiczny adres po wdrożeniu na **GitHub Pages**:
- Główna strona repo: `https://airbob289.github.io/trip-plan/`
- Start PWA: `https://airbob289.github.io/trip-plan/harmonogram_mobile_qr_pwa.html`

Mobilny harmonogram z QR + wersja desktop + kalkulator kosztów.

## Szybki start (GitHub Pages)
1. Utwórz repozytorium (np. `trip-plan`) i prześlij **wszystkie** pliki z tego folderu do gałęzi `main` (katalog główny).
2. Włącz Pages: **Settings → Pages** → *Build and deployment*: **Deploy from a branch**, **Branch:** `main` / `/ (root)`.
3. Po chwili strona będzie widoczna pod adresem:
   `https://airbob289.github.io/trip-plan/`
4. Strona startowa to `index.html` (przekierowuje do `harmonogram_mobile_qr_pwa.html`).

## Pliki kluczowe
- `harmonogram_mobile_qr_pwa.html` – PWA: mobilny harmonogram (Plan A/B, QR, tryb jasny/ciemny, druk)
- `manifest.webmanifest`, `sw.js` – manifest i service worker (cache offline)
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` – ikony aplikacji
- `mapa_trasy_leba_kolobrzeg_v2.png` – mapa trasy
- `plan_leba_kolobrzeg_links_nav.html` – wersja desktop (linki + nawigacja)
- `kalkulator_kosztow_export.html` – interaktywny kalkulator, eksport CSV, zapis/wczytanie
- `Nawiguj_dalej_trasa.pdf`, `Nawiguj_dalej_trasa_QR.pdf` – PDF z linkami/QR
- pliki `.ics` – wydarzenia do kalendarza (opcjonalnie)

## Uwaga
Jeśli zmienisz nazwy plików, uaktualnij:
- w `manifest.webmanifest`: `start_url`, `icons`
- w `sw.js`: listę `ASSETS`

---
_Gotowy adres PWA po wrzuceniu:_ https://airbob289.github.io/trip-plan/harmonogram_mobile_qr_pwa.html