# VARNETIVO STUDIO

Statyczna strona portfolio niezależnego studia projektowania stron internetowych.

## Uruchomienie lokalne

Nie wymagane są zależności ani build.

- Otwórz `index.html` bezpośrednio w przeglądarce, albo
- uruchom serwer: `python -m http.server 8000`
- następnie odwiedź `http://localhost:8000`.

## Publikacja

Wgraj zawartość całego folderu na dowolny statyczny hosting. Projekt jest przygotowany pod adres typu `https://<użytkownik>.github.io/varnetivo-studio/`. Wszystkie zasoby używają względnych ścieżek i nie wymagają zmiany po umieszczeniu w repozytorium `varnetivo-studio`.

## Konfiguracja

### Dane kontaktowe

Oficjalny adres kontaktowy to `varnetivo.studio@gmail.com`.

Sekcja kontaktowa i stopka używają bezpośrednich odnośników `mailto:`. Strona nie posiada formularza wysyłającego dane bez backendu — przycisk "Napisz wiadomość" otwiera aplikację pocztową użytkownika.

### Nazwa i cennik

Nazwę marki, slogan i teksty można zmienić w `index.html`. Ceny i zakres pakietów znajdują się w sekcji `pricing`.

## Zasoby

- Fonty: Google Fonts — Inter i Space Grotesk, licencja SIL Open Font License.
- Sygnet V, favicon i grafiki Open Graph zostały przygotowane lokalnie jako SVG.
- Do podglądów portfolio wykorzystano rzeczywiste zrzuty stron demonstracyjnych: wersje desktopowe i mobilne zapisano lokalnie w `assets/`.
- Linkowane projekty demonstracyjne: `https://ryft19.github.io/form01-barber/` i `https://ryft19.github.io/apex-detail/`.
