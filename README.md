# Moja Mapa – aplikacja dla pacjentów terapii schematów

Aplikacja webowa (PWA): wiedza ułożona w etapy, ćwiczenia i dzienniki do wypełniania, raport na sesję.
Działa na iPhonie, Androidzie i tablecie. Można ją dodać do ekranu głównego, a po pierwszym otwarciu działa bez internetu.

## Co jest w środku

- **Wiedza**: 31 lekcji w 5 modułach (od wprowadzenia do terapii schematów po utrwalanie zmian), 4 lekcje modułu dla par i słowniczek.
- **Ćwiczenia**: 38 dzienników i kart w 4 etapach terapii (Poznaję siebie, Rozpoznaję tryby, Zmieniam reakcje, Działam po nowemu) i w module dla par. Każde ma instrukcję: po co, kiedy, krok po kroku, przykład i wskazówki.
- **Raport**: pacjent wybiera okres (np. ostatnie 7 dni) i wysyła jeden plik `.html`. Plik otwiera się w każdej przeglądarce, zawiera podsumowania (średnie, najczęstsze tryby i potrzeby, sumy czasu) i wszystkie wpisy.
- **Zadania od terapeuty**: w zakładce Więcej → Dla terapeuty zaznaczasz ćwiczenia i lekcje, a aplikacja tworzy link i krótki kod. Zadania pojawiają się pacjentowi na ekranie Start.
- **Kopia zapasowa**: zapis i wczytanie wszystkich wpisów (np. przy zmianie telefonu).

## Prywatność

Wszystkie wpisy są zapisywane wyłącznie w pamięci urządzenia pacjenta (localStorage). Aplikacja nie ma serwera ani bazy danych i nie wysyła nigdzie żadnych danych. GitHub przechowuje tylko kod i treści edukacyjne. Terapeuta widzi wpisy tylko w raporcie, który pacjent sam mu wyśle.

## Publikacja na GitHub Pages (jednorazowo, ok. 10 minut)

1. Załóż konto na [github.com](https://github.com) (jeśli go nie masz).
2. Kliknij **New repository**. Nazwij je np. `moja-mapa`, ustaw **Public** (darmowe GitHub Pages wymaga publicznego repozytorium; w kodzie nie ma danych pacjentów). Kliknij **Create repository**.
3. Na stronie repozytorium kliknij **uploading an existing file**. Przeciągnij **całą zawartość** tego folderu (pliki `index.html`, `styles.css`, `sw.js`, `manifest.webmanifest`, `polityka-prywatnosci.html`, `.nojekyll` oraz foldery `js` i `icons`; foldery `integracja` i `natywna` są opcjonalne). Kliknij **Commit changes**.
   - Plik `.nojekyll` bywa ukryty w systemie. Jeśli go nie widać, można go pominąć.
4. Wejdź w **Settings → Pages**. W sekcji *Build and deployment* wybierz **Source: Deploy from a branch**, gałąź **main**, folder **/ (root)**. Kliknij **Save**.
5. Po 1–2 minutach na górze tej strony pojawi się adres, np. `https://twoja-nazwa.github.io/moja-mapa/`. To jest link dla pacjentów.

## Integracja z mailem z pracami domowymi

Folder `integracja/` zawiera katalog ćwiczeń, gotową funkcję dla Google Apps Script i instrukcję. Szczegóły są w `integracja/README.md`.

## Jak wysłać pacjentowi

- **Pierwszy raz**: wyślij link. Poproś, by otworzył go w Safari (iPhone) lub Chrome (Android) i dodał aplikację do ekranu głównego (instrukcja jest w aplikacji: Więcej → Instalacja).
- **Zadania na tydzień**: Więcej → Dla terapeuty → zaznacz ćwiczenia i lekcje.
  - Jeśli pacjent jeszcze nie ma aplikacji, wyślij **link z zadaniami**.
  - Jeśli już ją ma na ekranie głównym, wyślij **kod** (np. `kolo,tryby,l3-2`). Pacjent wkleja go w Więcej → Zadania od terapeuty.
  - Na iPhonie dane w Safari i w aplikacji z ekranu początkowego są przechowywane osobno, dlatego po instalacji używamy już tylko ikony i kodu.

## Jak zmieniać treści

- Lekcje: `js/content-lessons.js` (tablice `ETAPY` i `LEKCJE`).
- Ćwiczenia: `js/content-exercises.js` (tablica `CWICZENIA`; typy pól są opisane na początku pliku).
- Nazwa gabinetu w stopce raportu: `js/app.js`, obiekt `CONFIG`.
- **Po każdej zmianie** podnieś numer wersji w `sw.js` (np. `moja-mapa-v1.0.1`), żeby telefony pacjentów pobrały nową wersję. Pacjent zobaczy pasek „Dostępna nowa wersja treści”.
- Plik edytujesz bezpośrednio na GitHubie: otwórz go, kliknij ikonę ołówka, zmień i kliknij **Commit changes**.
- Nie zmieniaj identyfikatorów (`id`) istniejących ćwiczeń ani pól, bo wpisy pacjentów są do nich przypisane.

## Ważne

- Wyczyszczenie danych przeglądarki lub usunięcie aplikacji usuwa wpisy. Warto zachęcać pacjentów do kopii zapasowej (Więcej → Kopia zapasowa).
- Raport warto przesyłać kanałem uzgodnionym z pacjentem (np. szyfrowany komunikator lub e-mail), bo zawiera dane o zdrowiu.

## Aplikacja natywna (App Store / Google Play)

Folder `natywna/` zawiera projekt, który z tej samej wersji internetowej buduje aplikacje na iPhone'a i Androida (z przypomnieniami w telefonie). Instrukcja jest w `natywna/README.md`. Folder można wgrać na GitHub razem z resztą, nie przeszkadza wersji internetowej.

## Polityka prywatności

Plik `polityka-prywatnosci.html` uzupełnij (data, e-mail) przed udostępnieniem. Jej adres na GitHub Pages podajesz w sklepach z aplikacjami.
