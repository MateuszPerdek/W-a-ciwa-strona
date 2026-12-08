# Moja Mapa – aplikacja natywna (iPhone i Android)

Ten folder zamienia wersję internetową z folderu nadrzędnego w prawdziwe aplikacje na iPhone'a i Androida. Służy do tego **Capacitor** (wersja 8). Treści, ćwiczenia i raport są wspólne: zmieniasz je w jednym miejscu, w głównym folderze.

**Co aplikacja natywna ma dodatkowo:**
- **Przypomnienia** (Więcej → Przypomnienia): codzienne powiadomienia o wybranej godzinie, działające bez internetu. Dotknięcie powiadomienia otwiera nowy wpis w wybranym ćwiczeniu. Domyślnie są przygotowane trzy pauzy (9:00, 14:00, 20:00) i wieczorny dziennik trybów (21:00), wyłączone do czasu, aż pacjent je włączy.
- **Raport i kopia zapasowa** wysyłane przez systemowe okno „Udostępnij” (Mail, WhatsApp, Signal, Pliki…).
- Na iPhonie znika problem osobnych danych w Safari i w ikonie na ekranie początkowym.
- Na Androidzie działa systemowy przycisk „Wstecz”.

---

## Czego potrzebujesz

| Do czego | Co |
|---|---|
| Obie platformy | Komputer z [Node.js](https://nodejs.org) w wersji LTS |
| iPhone | **Mac** z aplikacją **Xcode** (bezpłatna, z App Store) i konto Apple Developer Program (99 USD rocznie) |
| Android | **Android Studio** (bezpłatne, Windows/Mac/Linux) i konto Google Play Console (jednorazowo 25 USD) |

Nie masz Maca? Wersję na iPhone'a można zbudować w chmurowej usłudze budowania aplikacji (np. Codemagic albo Ionic Appflow; sprawdź aktualny cennik) albo zlecić samo zbudowanie i wysłanie do App Store programiście. Cały kod jest gotowy.

---

## Krok 1. Ustawienia przed pierwszym budowaniem (raz)

1. **Identyfikator aplikacji** w `capacitor.config.json` → `appId`. Teraz jest tam `pl.gabinetycbt.mojamapa`. Musi być unikalny na świecie i **po publikacji nie da się go zmienić**. Najlepiej oprzeć go na domenie gabinetu (odwróconej), np. `pl.twojadomena.mojamapa`.
2. **Adres strony** w `../js/app.js` → `CONFIG.adresWWW`, np. `"https://twoja-nazwa.github.io/moja-mapa/"` (z ukośnikiem na końcu). Z tego adresu aplikacja tworzy linki z zadaniami i link do polityki prywatności.
3. **Polityka prywatności**: w `../polityka-prywatnosci.html` uzupełnij datę i adres e-mail. Sklepy wymagają jej adresu internetowego, więc opublikuj ją razem z wersją internetową na GitHub Pages. Przed publikacją warto, by przejrzał ją prawnik zajmujący się RODO w gabinecie.

## Krok 2. Instalacja i przygotowanie projektów (raz)

W terminalu, w tym folderze (`natywna`):

```bash
npm install
npx cap add ios        # tylko na Macu
npx cap add android
npm run ikony          # ikony i ekran startowy z folderu resources/
npm run sync           # kopiuje wersję internetową do www/ i do projektów
```

**Ikona powiadomień na Androidzie:** skopiuj `resources/ic_stat_moja_mapa.png` do `android/app/src/main/res/drawable/`. Bez tego Android pokaże w powiadomieniu biały kwadrat.

## Krok 3. Test na własnym telefonie

- **iPhone:** `npm run ios` otwiera Xcode. Podłącz telefon kablem, w zakładce *Signing & Capabilities* wybierz swoje konto (*Team*) i kliknij ▶. Do testów wystarczy bezpłatne Apple ID, ale tak zainstalowana aplikacja działa tylko 7 dni.
- **Android:** `npm run android` otwiera Android Studio. Podłącz telefon z włączonym debugowaniem USB i kliknij ▶.

Sprawdź: wpis, raport (Udostępnij), kopię zapasową, przypomnienie ustawione za 2 minuty i otwarcie wpisu z powiadomienia.

## Krok 4. Publikacja

### App Store (iPhone)
1. W App Store Connect utwórz aplikację z tym samym identyfikatorem (`appId`).
2. W Xcode, w pliku `ios/App/App/Info.plist` dodaj klucz `ITSAppUsesNonExemptEncryption` = `NO` (aplikacja nie używa własnego szyfrowania). Oszczędzi to pytań przy każdej wersji.
3. *Product → Archive → Distribute App → App Store Connect.*
4. W App Store Connect:
   - **Prywatność aplikacji:** „Dane nie są zbierane” (Data Not Collected). To prawda: nic nie opuszcza telefonu.
   - **Adres polityki prywatności:** link do `polityka-prywatnosci.html` na GitHub Pages.
   - **Kategoria:** Zdrowie i fitness (Health & Fitness).
   - **Uwagi dla recenzenta:** napisz, że to narzędzie dla pacjentów gabinetu psychoterapii, bez logowania, działa offline, ma przypomnienia i lokalne dzienniki. Przy aplikacjach zbudowanych z wersji internetowej Apple sprawdza, czy aplikacja daje coś więcej niż strona. Przypomnienia i praca bez internetu to tu główne argumenty.
5. Jeśli aplikacja ma być tylko dla Twoich pacjentów, a nie widoczna w wyszukiwarce sklepu, Apple pozwala wnioskować o **dystrybucję niepubliczną** (Unlisted App Distribution). Pacjent instaluje ją wtedy z bezpośredniego linku.

### Google Play (Android)
1. *Build → Generate Signed App Bundle* (plik `.aab`). **Zachowaj plik klucza (keystore) i hasła w bezpiecznym miejscu.** Bez nich nie wydasz aktualizacji.
2. W Play Console utwórz aplikację. W sekcji **Bezpieczeństwo danych** zaznacz, że aplikacja nie zbiera ani nie udostępnia danych.
3. Przy koncie osobistym Google wymaga najpierw zamkniętego testu (obecnie 12 testerów przez 14 dni). Konto organizacji tego nie wymaga, ale potrzebuje numeru D-U-N-S.

## Aktualizacje treści

1. Zmień treści w głównym folderze (`js/content-lessons.js`, `js/content-exercises.js`).
2. Podnieś numer wersji: w `package.json`, w Xcode (*Version* i *Build*) oraz w `android/app/build.gradle` (`versionName` i o 1 większy `versionCode`).
3. `npm run sync`, zbuduj i wyślij nową wersję do sklepów.

Wersja internetowa na GitHubie aktualizuje się od razu, a aplikacje w sklepach dopiero po recenzji (zwykle od jednego do kilku dni).

## Uwagi

- **Nie zmieniaj identyfikatorów** istniejących ćwiczeń i pól, bo wpisy pacjentów są do nich przypisane.
- **Charakter aplikacji:** w opisie w sklepie przedstawiaj ją jako materiały edukacyjne i dzienniki samoobserwacji wspierające psychoterapię, a nie jako narzędzie diagnozujące czy leczące. Oprogramowanie o celu medycznym może podlegać unijnym przepisom o wyrobach medycznych (MDR). Jeśli opis miałby obiecywać efekty leczenia, warto to skonsultować.
- Projekt został przygotowany i sprawdzony w przeglądarce, ale nie był budowany na iOS ani Androidzie. Przy pierwszym budowaniu mogą się pojawić drobne poprawki konfiguracji. Komunikaty Xcode i Android Studio zwykle mówią wprost, czego brakuje.
