# Moja Mapa w mailu z pracami domowymi

Aplikacja przyjmuje zadania od terapeuty na dwa sposoby. Oba możesz dołączyć do maila, który Twoje narzędzie wysyła po sesji.

1. **Link z zadaniami:** `https://TWOJ-ADRES/?zadania=kolo,tryby-krytyk,l3-3`
   Otwiera aplikację i zapisuje zadania na ekranie Start. Działa od razu na Androidzie i w przeglądarce.
2. **Kod zadań:** `kolo,tryby-krytyk,l3-3`
   Na iPhonie aplikacja dodana do ekranu początkowego ma osobną pamięć niż Safari, więc pacjent kopiuje kod i dotyka „Wklej kod zadań” na ekranie Start. Gdy iPhone otworzy link w Safari, aplikacja sama pokaże kod z przyciskiem „Kopiuj”.

Identyfikatory (np. `kolo`, `tryby-krytyk`, `l3-3`) są w pliku `katalog.csv` (kolumna `id`). Plik da się otworzyć w Google Sheets albo Excelu.

## Pliki w tym folderze

| Plik | Do czego |
|---|---|
| `katalog.csv`, `katalog.json` | Lista wszystkich ćwiczeń i lekcji: id, tytuł, grupa, opis i gotowy link. |
| `mojamapa.gs` | Funkcja `mojaMapaBlok(ids)` dla Google Apps Script (albo dowolnego JavaScriptu). Zwraca gotowy fragment maila w wersji tekstowej i HTML (w kolorach gabinetu), link i kod. |
| `generuj-katalog.js` | Odświeża trzy powyższe pliki po zmianie treści lub adresu strony. |

## Jak podłączyć do swojego narzędzia

- **Narzędzie w Google Apps Script (Gmail + Sheets/Calendar):**
  1. Dodaj do projektu nowy plik skryptu i wklej zawartość `mojamapa.gs`.
  2. Przy tworzeniu maila wywołaj `var b = mojaMapaBlok(["kolo","tryby-krytyk"]);`.
  3. Wstaw `b.text` do treści tekstowej, a `b.html` do `htmlBody`. Przykład jest na końcu pliku.
  4. Listę id możesz trzymać w arkuszu, np. w kolumnie „Moja Mapa” przy pacjencie albo sesji.
- **Inne narzędzie (np. Make, Zapier, własny formularz):** zbuduj link `ADRES?zadania=` + id oddzielone przecinkami i wklej go do szablonu maila razem z kodem i krótką instrukcją. Gotowy tekst pokazuje aplikacja: Więcej → Dla terapeuty.
- **Ręcznie:** w aplikacji Więcej → Dla terapeuty zaznacz zadania i kliknij „Kopiuj fragment maila”.

## Po opublikowaniu strony

Wpisz prawdziwy adres i odśwież pliki:

```bash
node integracja/generuj-katalog.js https://twoja-nazwa.github.io/moja-mapa/
```

Wpisz ten sam adres w `js/app.js` → `CONFIG.adresWWW`. Wtedy linki z ekranu „Dla terapeuty” wskazują na właściwą stronę.

Bez komputera: otwórz `mojamapa.gs` i zamień `https://ADRES-STRONY/` na swój adres (jedno miejsce na początku pliku).
