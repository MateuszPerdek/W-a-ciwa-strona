/* © 2026 Mateusz Perdek, Gabinety CBT Młyńska. Wszelkie prawa zastrzeżone. Kopiowanie i rozpowszechnianie bez pisemnej zgody autora zabronione. */
/* Moja Mapa – treści edukacyjne (ścieżka wiedzy w etapach)
   Każda lekcja: id, etap, tytul, min (czas czytania), opis, html, cwiczenia (powiązane ćwiczenia). */

const ETAPY = [
  { id: 1, tytul: "Podstawy", opis: "Czym jest terapia schematów, jak wygląda współpraca, skąd biorą się emocje i jakie potrzeby za nimi stoją." },
  { id: 2, tytul: "Schematy – okulary z przeszłości", opis: "Jak dawne doświadczenia kształtują to, jak dziś widzimy siebie, innych i świat." },
  { id: 3, tytul: "Tryby – kto teraz prowadzi?", opis: "Części nas, które przejmują ster w trudnych chwilach, i błędne koło, które tworzą." },
  { id: 4, tytul: "Umiejętności na co dzień", opis: "Interpretacje, uważność, dystans do myśli, złość, ugruntowanie i życzliwość wobec siebie." },
  { id: 5, tytul: "Głębsza zmiana", opis: "Granice dla Krytyka, troska o Dziecko, nowe zachowania, wartości i utrwalanie zmian." },
  { id: 6, tytul: "Dla par", opis: "Dodatkowy moduł dla osób w terapii par.", dodatkowy: true },
  { id: 8, tytul: "Sen i rytm dnia", opis: "Wcześniejszy koniec dnia: dlaczego odsypianie nie wystarcza, kotwica, lądowanie wieczorem i sen we dwoje.", dodatkowy: true },
  { id: 7, tytul: "Słowniczek", opis: "Najważniejsze pojęcia w jednym miejscu.", dodatkowy: true }
];

const SVG = {
  potrzeby: `<svg viewBox="0 0 340 250" role="img" aria-label="Mapa potrzeb emocjonalnych">
    <circle cx="170" cy="125" r="46" class="f-zd"/>
    <text x="170" y="118" class="t-w b" text-anchor="middle">Poczucie</text>
    <text x="170" y="134" class="t-w b" text-anchor="middle">wartości</text>
    <rect x="8" y="10" width="130" height="62" rx="12" class="f-dz"/>
    <text x="73" y="36" class="t-w b" text-anchor="middle">Więź</text>
    <text x="73" y="54" class="t-w s" text-anchor="middle">i bezpieczeństwo</text>
    <rect x="202" y="10" width="130" height="62" rx="12" class="f-em"/>
    <text x="267" y="36" class="t-w b" text-anchor="middle">Samostanowienie</text>
    <text x="267" y="54" class="t-w s" text-anchor="middle">i autonomia</text>
    <rect x="8" y="178" width="130" height="62" rx="12" class="f-rs"/>
    <text x="73" y="204" class="t-w b" text-anchor="middle">Spontaniczność</text>
    <text x="73" y="222" class="t-w s" text-anchor="middle">i zabawa</text>
    <rect x="202" y="178" width="130" height="62" rx="12" class="f-kr"/>
    <text x="267" y="204" class="t-w b" text-anchor="middle">Realne granice</text>
    <text x="267" y="222" class="t-w s" text-anchor="middle">i samokontrola</text>
    <path d="M138 60 L132 95 M202 60 L208 95 M138 190 L132 155 M202 190 L208 155" class="ln"/>
  </svg>`,
  sciezka: `<svg viewBox="0 0 340 300" role="img" aria-label="Od niezaspokojonej potrzeby do schematu">
    <g class="steps">
      <rect x="20" y="6" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="31" text-anchor="middle" class="b">1. Potrzeba dziecka (np. bliskość)</text>
      <rect x="20" y="64" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="89" text-anchor="middle">2. Brak: potrzeba często pozostaje bez odpowiedzi</text>
      <rect x="20" y="122" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="147" text-anchor="middle">3. Ból: smutek, lęk, wstyd, złość</text>
      <rect x="20" y="180" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="205" text-anchor="middle">4. Wniosek: „Nikt nie będzie przy mnie”</text>
      <rect x="20" y="238" width="300" height="52" rx="10" class="f-dz"/><text x="170" y="260" text-anchor="middle" class="t-w b">5. Schemat</text><text x="170" y="278" text-anchor="middle" class="t-w s">uruchamia się dziś w podobnych sytuacjach</text>
    </g>
    <path d="M170 46v16M170 104v16M170 162v16M170 220v16" class="ln arr"/>
  </svg>`,
  tryby: `<svg viewBox="0 0 340 260" role="img" aria-label="Mapa trybów">
    <rect x="95" y="95" width="150" height="70" rx="14" class="f-zd"/>
    <text x="170" y="126" text-anchor="middle" class="t-w b">Zdrowy Dorosły</text>
    <text x="170" y="144" text-anchor="middle" class="t-w s">zauważa, rozumie, wybiera</text>
    <rect x="6" y="8" width="150" height="66" rx="12" class="f-dz"/>
    <text x="81" y="36" text-anchor="middle" class="t-w b">Tryby dziecięce</text>
    <text x="81" y="54" text-anchor="middle" class="t-w s">emocje i potrzeby</text>
    <rect x="184" y="8" width="150" height="66" rx="12" class="f-kr"/>
    <text x="259" y="36" text-anchor="middle" class="t-w b">Krytyk</text>
    <text x="259" y="54" text-anchor="middle" class="t-w s">surowy głos w głowie</text>
    <rect x="6" y="186" width="150" height="66" rx="12" class="f-rs"/>
    <text x="81" y="214" text-anchor="middle" class="t-w b">Tryby radzenia</text>
    <text x="81" y="232" text-anchor="middle" class="t-w s">sobie (ochrona)</text>
    <rect x="184" y="186" width="150" height="66" rx="12" class="f-em"/>
    <text x="259" y="214" text-anchor="middle" class="t-w b">Szczęśliwe Dziecko</text>
    <text x="259" y="232" text-anchor="middle" class="t-w s">radość, ciekawość</text>
    <path d="M120 74 L140 95 M220 74 L200 95 M120 186 L140 165 M220 186 L200 165" class="ln"/>
  </svg>`,
  kolo: `<svg viewBox="0 0 340 330" role="img" aria-label="Błędne koło trybów">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-ink"/></marker></defs>
    <path d="M170 52 A118 118 0 0 1 282 140" class="ln" marker-end="url(#ar)"/>
    <path d="M282 196 A118 118 0 0 1 200 280" class="ln" marker-end="url(#ar)"/>
    <path d="M140 280 A118 118 0 0 1 58 196" class="ln" marker-end="url(#ar)"/>
    <path d="M58 140 A118 118 0 0 1 150 52" class="ln" marker-end="url(#ar)"/>
    <rect x="105" y="10" width="130" height="44" rx="10" class="f-soft"/><text x="170" y="37" text-anchor="middle" class="b">1. Wyzwalacz</text>
    <rect x="232" y="142" width="104" height="52" rx="10" class="f-kr"/><text x="284" y="164" text-anchor="middle" class="t-w b">2. Krytyk</text><text x="284" y="181" text-anchor="middle" class="t-w s">i schemat</text>
    <rect x="110" y="276" width="120" height="48" rx="10" class="f-dz"/><text x="170" y="297" text-anchor="middle" class="t-w b">3. Dziecko</text><text x="170" y="313" text-anchor="middle" class="t-w s">ból, lęk, wstyd</text>
    <rect x="4" y="142" width="108" height="52" rx="10" class="f-rs"/><text x="58" y="164" text-anchor="middle" class="t-w b">4. Ochrona</text><text x="58" y="181" text-anchor="middle" class="t-w s">ulga na chwilę</text>
    <circle cx="170" cy="168" r="48" class="f-zd"/><text x="170" y="162" text-anchor="middle" class="t-w b">Zdrowy</text><text x="170" y="180" text-anchor="middle" class="t-w b">Dorosły</text>
  </svg>`,
  stop: `<svg viewBox="0 0 340 205" role="img" aria-label="Bodziec, przestrzeń wolności, reakcja">
    <rect x="2" y="70" width="78" height="56" rx="10" class="f-soft"/><text x="41" y="96" text-anchor="middle" class="b">Bodziec</text><text x="41" y="113" text-anchor="middle" class="s">co się dzieje</text>
    <rect x="260" y="70" width="78" height="56" rx="10" class="f-soft"/><text x="299" y="96" text-anchor="middle" class="b">Reakcja</text><text x="299" y="113" text-anchor="middle" class="s">wybrana</text>
    <rect x="92" y="14" width="156" height="160" rx="14" class="f-zd"/>
    <text x="170" y="38" text-anchor="middle" class="t-w b">Przestrzeń wolności</text>
    <text x="104" y="66" class="t-w s">S – zatrzymaj się</text>
    <text x="104" y="90" class="t-w s">T – krok w tył</text>
    <text x="104" y="114" class="t-w s">O – obserwuj, tu i teraz:</text>
    <text x="118" y="130" class="t-w s">dotknij, nazwij</text>
    <text x="104" y="156" class="t-w s">P – działaj uważnie</text>
    <path d="M80 98h10M248 98h10" class="ln"/>
    <path d="M41 126 V184 H299 V128" class="ln dash"/>
    <text x="170" y="200" text-anchor="middle" class="s mute">automatyzm: reakcja bez przerwy</text>
  </svg>`,

  okno: `<svg viewBox="0 0 340 220" role="img" aria-label="Okno tolerancji">
    <rect x="10" y="8" width="320" height="58" rx="10" class="f-kr"/>
    <text x="170" y="32" text-anchor="middle" class="t-w b">Za dużo: nadpobudzenie</text>
    <text x="170" y="51" text-anchor="middle" class="t-w s">panika, złość, gonitwa myśli, „zalanie”</text>
    <rect x="10" y="80" width="320" height="58" rx="10" class="f-zd"/>
    <text x="170" y="104" text-anchor="middle" class="t-w b">Okno tolerancji</text>
    <text x="170" y="123" text-anchor="middle" class="t-w s">czuję, myślę i mogę wybierać</text>
    <rect x="10" y="152" width="320" height="58" rx="10" class="f-dz"/>
    <text x="170" y="176" text-anchor="middle" class="t-w b">Za mało: niedopobudzenie</text>
    <text x="170" y="195" text-anchor="middle" class="t-w s">odrętwienie, pustka, „odcięcie”</text>
  </svg>`,
  gora: `<svg viewBox="0 0 340 250" role="img" aria-label="Góra lodowa emocji">
    <rect x="0" y="92" width="340" height="158" class="f-water"/>
    <path d="M130 92 L170 20 L210 92 Z" class="f-ice"/>
    <path d="M130 92 L36 238 L304 238 L210 92 Z" class="f-ice2"/>
    <text x="170" y="80" text-anchor="middle" class="b">Złość</text>
    <text x="8" y="34" class="s">Widać na zewnątrz:</text>
    <text x="8" y="50" class="s">krzyk, sarkazm,</text>
    <text x="8" y="66" class="s">wycofanie</text>
    <text x="170" y="138" text-anchor="middle" class="b">Smutek, lęk, wstyd</text>
    <text x="170" y="166" text-anchor="middle" class="s">Pod powierzchnią:</text>
    <text x="170" y="182" text-anchor="middle" class="s">Wrażliwe Dziecko</text>
    <text x="170" y="216" text-anchor="middle" class="b">Potrzeba: bliskość, szacunek</text>
  </svg>`,
  senTydzien: `<svg viewBox="0 0 340 210" role="img" aria-label="Wykres snu w tygodniu: około 4,5 do 5,5 godziny w dni robocze i 12 do 13 godzin w weekend">
    <line x1="34" y1="20" x2="34" y2="176" stroke="currentColor" opacity=".25"/>
    <line x1="34" y1="176" x2="334" y2="176" stroke="currentColor" opacity=".25"/>
    <text x="28" y="180" class="s mute" text-anchor="end">0</text>
    <text x="28" y="128" class="s mute" text-anchor="end">4</text>
    <text x="28" y="76" class="s mute" text-anchor="end">8</text>
    <text x="28" y="24" class="s mute" text-anchor="end">12 h</text>
    <rect x="44" y="111" width="30" height="65" rx="4" class="f-dz"/>
    <rect x="86" y="118" width="30" height="58" rx="4" class="f-dz"/>
    <rect x="128" y="105" width="30" height="71" rx="4" class="f-dz"/>
    <rect x="170" y="118" width="30" height="58" rx="4" class="f-dz"/>
    <rect x="212" y="124" width="30" height="52" rx="4" class="f-dz"/>
    <rect x="254" y="7" width="30" height="169" rx="4" class="f-kr"/>
    <rect x="296" y="20" width="30" height="156" rx="4" class="f-kr"/>
    <line x1="34" y1="79" x2="334" y2="79" stroke="var(--zd)" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="40" y="73" class="s b" fill="var(--zd)">potrzeba ok. 7,5 h</text>
    <text x="59" y="194" class="s" text-anchor="middle">Pn</text><text x="101" y="194" class="s" text-anchor="middle">Wt</text>
    <text x="143" y="194" class="s" text-anchor="middle">Śr</text><text x="185" y="194" class="s" text-anchor="middle">Cz</text>
    <text x="227" y="194" class="s" text-anchor="middle">Pt</text><text x="269" y="194" class="s" text-anchor="middle">Sb</text>
    <text x="311" y="194" class="s" text-anchor="middle">Nd</text>
  </svg>`,
  senKolo: `<svg viewBox="0 0 340 260" role="img" aria-label="Błędne koło: wieczór wciąga, późne zasypianie, niewyspanie, dzień na rezerwie, wieczór jako mój czas">
    <defs><marker id="snA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>
    <rect x="100" y="6" width="140" height="50" rx="12" class="f-em"/>
    <text x="170" y="28" class="t-w b" text-anchor="middle">Wieczór wciąga</text>
    <text x="170" y="45" class="t-w s" text-anchor="middle">„jeszcze tylko…”</text>
    <rect x="214" y="96" width="122" height="50" rx="12" class="f-kr"/>
    <text x="275" y="118" class="t-w b" text-anchor="middle">Zasypiam</text>
    <text x="275" y="135" class="t-w s" text-anchor="middle">o 4–5 rano</text>
    <rect x="160" y="200" width="140" height="50" rx="12" class="f-dz"/>
    <text x="230" y="222" class="t-w b" text-anchor="middle">Niewyspanie</text>
    <text x="230" y="239" class="t-w s" text-anchor="middle">dzień na rezerwie</text>
    <rect x="20" y="200" width="122" height="50" rx="12" class="f-rs"/>
    <text x="81" y="222" class="t-w b" text-anchor="middle">Odsypianie</text>
    <text x="81" y="239" class="t-w s" text-anchor="middle">w weekend</text>
    <rect x="4" y="96" width="122" height="50" rx="12" class="f-ink"/>
    <text x="65" y="118" class="t-w b" text-anchor="middle">Wieczór to</text>
    <text x="65" y="135" class="t-w s" text-anchor="middle">„mój czas”, brak senności</text>
    <path d="M240 40 Q290 55 286 92" fill="none" stroke="var(--mute)" stroke-width="2" marker-end="url(#snA)"/>
    <path d="M280 148 Q285 185 280 198" fill="none" stroke="var(--mute)" stroke-width="2" marker-end="url(#snA)"/>
    <path d="M158 225 L146 225" fill="none" stroke="var(--mute)" stroke-width="2" marker-end="url(#snA)"/>
    <path d="M60 198 Q55 175 60 150" fill="none" stroke="var(--mute)" stroke-width="2" marker-end="url(#snA)"/>
    <path d="M60 94 Q60 45 96 33" fill="none" stroke="var(--mute)" stroke-width="2" marker-end="url(#snA)"/>
  </svg>`,
  senSchody: `<svg viewBox="0 0 340 210" role="img" aria-label="Schodki: pora kładzenia się przesuwa się co kilka dni o 15 minut, godzina wstawania stoi w miejscu">
    <text x="6" y="30" class="s mute">4:30</text>
    <text x="6" y="150" class="s mute">0:30</text>
    <path d="M44 26 H84 V42 H124 V58 H164 V74 H204 V90 H244 V106 H284 V122 H330" fill="none" stroke="var(--dz)" stroke-width="4" stroke-linejoin="round"/>
    <text x="90" y="20" class="s b" fill="var(--dz)">pora kładzenia się: −15 min co 3–4 dni</text>
    <path d="M300 126 L300 146" stroke="var(--dz)" stroke-dasharray="3 3"/>
    <text x="300" y="160" class="s mute" text-anchor="middle">dalej…</text>
    <rect x="44" y="178" width="286" height="24" rx="8" class="f-zd"/>
    <text x="187" y="195" class="t-w b" text-anchor="middle">Kotwica: wstaję o tej samej porze 7 dni w tygodniu</text>
  </svg>`,
  senAlarmy: `<svg viewBox="0 0 340 130" role="img" aria-label="Oś czasu: alarmy 90, 60 i 30 minut przed pójściem do łóżka">
    <line x1="20" y1="60" x2="322" y2="60" stroke="var(--mute)" stroke-width="3"/>
    <circle cx="30" cy="60" r="13" class="f-dz"/><text x="30" y="65" class="t-w b s" text-anchor="middle">−90</text>
    <circle cx="120" cy="60" r="13" class="f-em"/><text x="120" y="65" class="t-w b s" text-anchor="middle">−60</text>
    <circle cx="210" cy="60" r="13" class="f-zd"/><text x="210" y="65" class="t-w b s" text-anchor="middle">−30</text>
    <circle cx="305" cy="60" r="15" class="f-ink"/><text x="305" y="65" class="t-w b" text-anchor="middle">☾</text>
    <text x="30" y="30" class="s b">Wybierz</text><text x="30" y="44" class="s">miejsce lądowania</text>
    <text x="120" y="96" class="s b" text-anchor="middle">Koniec dnia</text><text x="120" y="110" class="s" text-anchor="middle">notatka-stop, telefon</text>
    <text x="210" y="30" class="s b" text-anchor="middle">Łazienka</text><text x="210" y="44" class="s" text-anchor="middle">rytuał</text>
    <text x="305" y="96" class="s b" text-anchor="middle">Łóżko</text>
  </svg>`
};

const LEKCJE = [
/* ───────────── ETAP 1 ───────────── */
{ id: "l1-1", etap: 1, min: 5, tytul: "Czym jest terapia schematów?",
  opis: "Główna idea terapii, jak przebiega i jak korzystać z tej aplikacji.",
  cwiczenia: ["cele", "pauza"],
  html: `
<p>Terapia schematów powstała z myślą o trudnościach, które powtarzają się latami: tych samych bolesnych reakcjach, podobnych konfliktach, poczuciu, że „znowu to samo”. Jej twórcą jest amerykański psycholog Jeffrey Young. Łączy ona pracę z myślami i zachowaniami (jak w terapii poznawczo-behawioralnej) z pracą z emocjami, wspomnieniami z dzieciństwa i z samą relacją terapeutyczną.</p>
<h3>Główna idea w trzech zdaniach</h3>
<ol>
<li>Każde dziecko ma podstawowe potrzeby emocjonalne: bezpieczeństwa, bliskości, akceptacji, swobody, zabawy i rozsądnych granic.</li>
<li>Gdy któraś z nich często pozostawała bez odpowiedzi, dziecko wyciąga wnioski o sobie i świecie. Z tych wniosków powstają <b>schematy</b>.</li>
<li>Dziś schematy uruchamiają się w sytuacjach, które przypominają dawne, i wtedy reagujemy silniej, niż wymaga tego chwila.</li>
</ol>
<div class="note"><b>Cel terapii</b> to nie „naprawienie” Ciebie. Chodzi o wzmocnienie tej części, którą nazywamy <b>Zdrowym Dorosłym</b>: ona rozpoznaje, co się dzieje, rozumie swoje potrzeby i potrafi o nie zadbać.</div>
<h3>Jak przebiega terapia?</h3>
<ul>
<li><b>Zrozumienie.</b> Wspólnie tworzymy mapę Twoich schematów i trybów.</li>
<li><b>Rozpoznawanie.</b> Uczysz się zauważać na bieżąco, co się w Tobie uruchamia.</li>
<li><b>Zmiana emocjonalna.</b> Pracujemy z Krytykiem i z Wrażliwym Dzieckiem, także w wyobraźni i na krzesłach.</li>
<li><b>Zmiana zachowań.</b> Próbujesz nowych sposobów działania w codziennym życiu.</li>
<li><b>Utrwalenie.</b> Wzmacniamy to, co działa, i przygotowujemy się na trudniejsze dni.</li>
</ul>
<h3>Jak korzystać z aplikacji?</h3>
<ul>
<li><b>Wiedza</b> jest ułożona w etapy, od najprostszych tematów. Czytaj po kolei, w swoim tempie, najlepiej tak, jak omawiamy to na sesjach.</li>
<li><b>Ćwiczenia</b> wypełniasz między sesjami. Wszystko zapisuje się tylko w Twoim telefonie.</li>
<li>Przed sesją przygotuj <b>raport</b> z ostatniego tygodnia i wyślij go terapeucie.</li>
</ul>
<div class="tip">Nie ma złych odpowiedzi. Krótki, niedokończony wpis jest lepszy niż żaden.</div>`},

{ id: "l1-6", etap: 1, min: 5, tytul: "Relacja z terapeutą",
  opis: "Dlaczego w terapii schematów relacja jest tak ważna i jak o niej rozmawiać.",
  cwiczenia: [],
  html: `
<p>W terapii schematów relacja z terapeutą nie jest tylko tłem. Sama w sobie jest narzędziem zmiany. Wiele schematów powstało w relacjach, więc w relacji mogą też zacząć się zmieniać.</p>
<h3>Ograniczone ponowne rodzicielstwo</h3>
<p>Brzmi to poważnie, ale chodzi o coś prostego: w granicach profesjonalnej relacji terapeuta stara się dać Ci część tego, czego zabrakło w dzieciństwie. Może to być ciepło, zrozumienie, stałość, uznanie Twoich potrzeb, ale też jasne, życzliwe granice. Wrażliwe Dziecko ma okazję doświadczyć, że ktoś jest obok i się nie odwraca.</p>
<h3>Empatyczna konfrontacja</h3>
<p>Terapeuta będzie czasem łagodnie, ale wprost zwracał uwagę na tryby, które działają na sesji: „Widzę, że teraz mówisz bardzo rzeczowo. Czy to nie Odłączony Obrońca?”. To nie krytyka. To zaproszenie, żeby razem zobaczyć, co się dzieje, i zrozumieć, przed czym ten tryb Cię chroni.</p>
<h3>Tryby pojawiają się też wobec terapeuty</h3>
<ul>
<li>Uległy może sprawiać, że zgadzasz się na wszystko, choć coś Ci nie pasuje.</li>
<li>Krytyk może mówić: „Terapeuta pewnie ma mnie dość”.</li>
<li>Odłączony Obrońca może sprawiać, że mówisz o trudnych rzeczach bez emocji.</li>
</ul>
<div class="note"><b>Mów o tym.</b> Jeśli coś na sesji Cię zraniło, zezłościło albo było niezrozumiałe, powiedz to. To nie zepsuje relacji. Przeciwnie: rozmowa o trudnościach w relacji to jedna z najcenniejszych chwil w terapii.</div>
<div class="tip">Na początku Zdrowego Dorosłego często „pożycza” terapeuta. Z czasem coraz częściej odzywa się Twój własny głos.</div>`},

{ id: "l1-2", etap: 1, min: 6, tytul: "Twoje potrzeby emocjonalne",
  opis: "Cztery grupy potrzeb i poczucie wartości w ich centrum.",
  cwiczenia: ["pauza", "potrzeby-tydzien"],
  html: `
<p>Potrzeby emocjonalne są tak samo prawdziwe jak głód czy zmęczenie. Nie są kaprysem ani słabością. Kiedy są zaspokojone, czujemy spokój, ciekawość i siłę. Kiedy długo czekają, pojawia się napięcie, smutek, złość albo pustka.</p>
<figure>${SVG.potrzeby}<figcaption>Cztery grupy potrzeb. W środku poczucie własnej wartości, które rośnie, gdy pozostałe są zaspokajane.</figcaption></figure>
<h3>Więź i bezpieczeństwo</h3>
<p>Potrzeba bliskości, stabilnej obecności drugiej osoby, akceptacji, ciepła i zrozumienia. <i>Przykład:</i> chcę, żeby ktoś mnie wysłuchał, kiedy jest mi trudno.</p>
<h3>Samostanowienie i autonomia</h3>
<p>Potrzeba decydowania o sobie, wyrażania własnego zdania, rozwoju i poczucia, że sobie radzę. <i>Przykład:</i> chcę sam(a) wybrać, jak spędzę weekend.</p>
<h3>Spontaniczność i zabawa</h3>
<p>Potrzeba radości, lekkości, odpoczynku bez celu i swobodnego wyrażania emocji. <i>Przykład:</i> chcę się powygłupiać, nie myśląc o tym, czy to „produktywne”.</p>
<h3>Realne granice i samokontrola</h3>
<p>Potrzeba rozsądnych zasad, które dają oparcie, oraz umiejętności odraczania przyjemności i liczenia się z innymi. <i>Przykład:</i> chcę umieć odłożyć telefon, kiedy jestem zmęczony(-a).</p>
<h3>Poczucie wartości</h3>
<p>Przekonanie, że jestem w porządku taki(-a), jaki(-a) jestem, i zasługuję na dobro. Rośnie, gdy pozostałe potrzeby są zaspokajane, i słabnie, gdy długo są pomijane.</p>
<div class="note"><b>Ważne rozróżnienie.</b> Potrzeba to coś ogólnego (np. bliskość). Pragnienie to konkretny sposób jej zaspokojenia (np. „chcę, żeby on teraz zadzwonił”). Jedną potrzebę można zaspokoić na wiele sposobów, i to daje nam wolność.</div>
<h3>Jak rozpoznać, że potrzeba czeka?</h3>
<p>Najczęściej mówią o tym emocje: samotność i smutek wskazują na więź, złość na naruszone granice lub autonomię, nuda i pustka na brak radości, a chaos i rozbicie na brak struktury.</p>`},

{ id: "l1-3", etap: 1, min: 5, tytul: "Emocje jako sygnały",
  opis: "Co mówią nam podstawowe emocje i jak je rozpoznawać w ciele.",
  cwiczenia: ["pauza", "niechce"],
  html: `
<p>Emocje są jak lampki na desce rozdzielczej: informują, że dzieje się coś ważnego dla naszych potrzeb. Nie trzeba się ich pozbywać. Warto je zauważyć, nazwać i zrozumieć.</p>
<table class="tbl">
<tr><th>Emocja</th><th>Co może mówić</th><th>Czego może potrzebować</th></tr>
<tr><td>Lęk</td><td>„Coś mi zagraża”</td><td>bezpieczeństwa, wsparcia, informacji</td></tr>
<tr><td>Smutek</td><td>„Coś straciłem(-am) lub tego mi brak”</td><td>pocieszenia, bliskości, czasu</td></tr>
<tr><td>Złość</td><td>„Przekroczono moją granicę”, „to niesprawiedliwe”</td><td>szacunku, wpływu, ochrony granic</td></tr>
<tr><td>Wstyd</td><td>„Ze mną jest coś nie tak”</td><td>akceptacji, życzliwości</td></tr>
<tr><td>Poczucie winy</td><td>„Zrobiłem(-am) coś wbrew moim wartościom”</td><td>naprawienia, przebaczenia</td></tr>
<tr><td>Samotność</td><td>„Nikt nie jest ze mną”</td><td>więzi, kontaktu</td></tr>
<tr><td>Radość</td><td>„To jest dla mnie dobre”</td><td>więcej tego, dzielenia się</td></tr>
</table>
<h3>Emocje mieszkają w ciele</h3>
<p>Zanim nazwiemy emocję, często czujemy ją w ciele: ściśnięty żołądek, ucisk w gardle, gorąco na twarzy, ciężar w klatce piersiowej, napięte ramiona. Zatrzymanie się przy ciele to najprostsza droga do emocji.</p>
<h3>Siła emocji: skala 0–10</h3>
<p>W ćwiczeniach będziesz oceniać siłę emocji od 0 (brak) do 10 (najsilniejsza, jaką znam). Ta skala pomaga zauważyć, kiedy reakcja jest współmierna do sytuacji, a kiedy „pali się” coś starszego, z przeszłości.</p>
<div class="tip">Kiedy nie wiesz, co czujesz, zacznij od ciała: „Gdzie to czuję? Czy to bardziej ciężar, ucisk czy gorąco?”. Nazwa emocji często przychodzi później.</div>`},

{ id: "l1-4", etap: 1, min: 5, tytul: "Myśli automatyczne",
  opis: "Jak szybkie myśli wpływają na to, co czujemy i robimy.",
  cwiczenia: ["mysli"],
  html: `
<p>W każdej sytuacji przez głowę przebiegają szybkie, odruchowe myśli. Pojawiają się same, brzmią przekonująco i zwykle nie sprawdzamy, czy są prawdziwe. To one w dużym stopniu decydują o tym, co poczujemy.</p>
<div class="chain"><span>Sytuacja</span><span>Myśl</span><span>Emocja</span><span>Ciało</span><span>Zachowanie</span></div>
<h3>Przykład</h3>
<p>Znajomy nie odpowiada na wiadomość od wczoraj.</p>
<ul>
<li>Myśl: „Pewnie go zirytowałem(-am)”. Emocja: lęk, wstyd. Zachowanie: wysyłam przeprosiny.</li>
<li>Myśl: „Ma mnie gdzieś”. Emocja: złość. Zachowanie: nie odpisuję mu przez tydzień.</li>
<li>Myśl: „Pewnie ma dużo na głowie”. Emocja: spokój. Zachowanie: czekam albo dopytuję.</li>
</ul>
<p>Ta sama sytuacja, trzy różne myśli i trzy różne dni.</p>
<div class="note"><b>Myśl to nie fakt.</b> Myśl jest jedną z możliwych wersji wydarzeń. Czasem trafną, czasem bardzo przesadzoną.</div>
<h3>Jak je łapać?</h3>
<ul>
<li>Sygnałem jest nagła zmiana nastroju. Zapytaj: „Co przed chwilą przeszło mi przez głowę?”.</li>
<li>Zapisz myśl dosłownie, tak jak brzmiała.</li>
<li>Oceń, na ile w nią wierzysz (0–100%).</li>
</ul>
<h3>Model ABC</h3>
<p>Ten mechanizm opisuje klasyczny model ABC: <b>A</b> to zdarzenie aktywujące, <b>B</b> to przekonania i myśli o nim, a <b>C</b> to konsekwencje, czyli emocje i zachowanie. Wydaje się, że to A wywołuje C, ale zwykle pośrodku stoi B. A skoro B jest interpretacją, to można ją sprawdzić i zmienić.</p>
<p>W dzienniku ABC po zapisaniu A, B i C oddajesz głos <b>Zdrowemu Dorosłemu</b>: co mówią fakty, co powiedziałby mądry, życzliwy przyjaciel i co możesz zrobić teraz.</p>
<p>Później, w etapie 3, zobaczysz, że wiele takich myśli to głos konkretnych trybów, na przykład Krytyka.</p>`},

/* ───────────── ETAP 2 ───────────── */
{ id: "l1-5", etap: 1, min: 5, tytul: "Jak pracować z ćwiczeniami między sesjami",
  opis: "Po co są zadania domowe, jak często je robić i co, gdy się nie udaje.",
  cwiczenia: ["pauza", "mysli"],
  html: `
<p>Sesja to około godziny w tygodniu. Reszta życia dzieje się poza gabinetem. Ćwiczenia między sesjami przenoszą to, co odkrywamy razem, do codzienności, a codzienność przynoszą z powrotem na sesję.</p>
<h3>Po co to wszystko?</h3>
<ul>
<li><b>Materiał na sesję.</b> Wpisy z tygodnia pokazują, co naprawdę się dzieje, a nie tylko to, co pamiętamy w gabinecie.</li>
<li><b>Trening.</b> Rozpoznawanie trybów i reagowanie jak Zdrowy Dorosły to umiejętności. Rosną od powtarzania, jak mięśnie.</li>
<li><b>Widoczny postęp.</b> Po kilku tygodniach możesz porównać wpisy i zobaczyć zmianę.</li>
</ul>
<h3>Jak to robić?</h3>
<ul>
<li>Lepiej krótko i regularnie niż długo i rzadko. Trzy krótkie wpisy w tygodniu dają więcej niż jeden długi.</li>
<li>Pisz swoimi słowami, hasłami. Nikt nie ocenia stylu.</li>
<li>Gdy emocje są bardzo silne, najpierw zadbaj o siebie. Wpis możesz zrobić później.</li>
<li>Jeśli czegoś nie wiesz, zostaw puste. Dokończymy razem na sesji.</li>
<li>Przed sesją przygotuj raport z ostatnich 7 dni i wyślij go terapeucie.</li>
</ul>
<div class="note"><b>Krytyk lubi zadania domowe.</b> Może mówić: „Za mało wpisów”, „Robisz to źle”, „Nie ma sensu”. Zauważ go i nazwij. Niezrobione ćwiczenie też jest cenną informacją: porozmawiamy, co przeszkodziło.</div>
<div class="tip">Ustaw sobie stałą porę na ćwiczenia, np. wieczorem po kolacji, i przypomnienie w telefonie.</div>`},

{ id: "l2-1", etap: 2, min: 5, tytul: "Skąd się biorą schematy?",
  opis: "Droga od niezaspokojonej potrzeby do schematu, który działa dziś.",
  cwiczenia: ["historia"],
  html: `
<p>Schemat to głęboki wzorzec, na który składają się wspomnienia, emocje, odczucia w ciele i przekonania o sobie, innych i świecie. Powstaje w dzieciństwie lub w młodości i działa jak <b>okulary</b>: przez nie patrzymy na nowe sytuacje, często nie wiedząc, że je nosimy.</p>
<figure>${SVG.sciezka}<figcaption>Jak powstaje schemat.</figcaption></figure>
<h3>Co wpływa na powstanie schematów?</h3>
<ul>
<li><b>Niezaspokojone potrzeby</b>: brak ciepła, krytyka, chłód, niestabilność, nadmierna kontrola albo brak granic.</li>
<li><b>Bolesne doświadczenia</b>: odrzucenie przez rówieśników, upokorzenie, strata, przemoc.</li>
<li><b>Temperament</b>: jedni rodzą się bardziej wrażliwi, inni bardziej odporni.</li>
<li><b>Utożsamienie</b>: dziecko przejmuje sposób patrzenia ważnych dorosłych.</li>
</ul>
<div class="note"><b>Schemat był kiedyś rozsądny.</b> Wniosek „lepiej nie pokazywać smutku” mógł chronić dziecko w domu, w którym smutek złościł dorosłych. Problem w tym, że dziś te okulary zostały, choć sytuacja jest już inna.</div>
<h3>Po czym poznać, że uruchomił się schemat?</h3>
<ul>
<li>Reakcja jest silniejsza, niż wynikałoby z sytuacji.</li>
<li>Pojawia się znajome uczucie: „znowu to samo”.</li>
<li>Czujesz się młodszy(-a), mniejszy(-a), bezradny(-a).</li>
<li>Myśli brzmią jak twarde prawdy: „zawsze”, „nigdy”, „wszyscy”.</li>
</ul>`},

{ id: "l2-2", etap: 2, min: 8, tytul: "Osiemnaście schematów",
  opis: "Krótki przewodnik po schematach w pięciu obszarach. Do zaglądania.",
  cwiczenia: ["historia"],
  html: `
<p>Jeffrey Young opisał 18 schematów i pogrupował je w pięć obszarów, zależnie od tego, której potrzeby dotyczą. Większość z nas ma kilka silniejszych schematów. Rozwiń obszar, żeby zobaczyć opisy.</p>
<details open><summary>Odłączenie i odrzucenie <small>(potrzeba więzi i bezpieczeństwa)</small></summary>
<dl>
<dt>Opuszczenie / niestabilność</dt><dd>„Bliskie osoby w końcu odejdą albo nie będą przy mnie, kiedy będą potrzebne”.</dd>
<dt>Nieufność / skrzywdzenie</dt><dd>„Inni mnie wykorzystają, zranią albo oszukają”.</dd>
<dt>Deprywacja emocjonalna</dt><dd>„Nikt naprawdę nie zrozumie i nie zaopiekuje się mną”.</dd>
<dt>Wadliwość / wstyd</dt><dd>„Coś jest ze mną nie tak. Gdyby inni mnie poznali, odrzuciliby mnie”.</dd>
<dt>Izolacja społeczna / wyobcowanie</dt><dd>„Jestem inny(-a), nie pasuję do żadnej grupy”.</dd>
</dl></details>
<details><summary>Zaburzona autonomia i dokonania <small>(potrzeba samodzielności)</small></summary>
<dl>
<dt>Zależność / niekompetencja</dt><dd>„Bez pomocy innych nie poradzę sobie z codziennymi sprawami”.</dd>
<dt>Podatność na zranienie</dt><dd>„Zaraz wydarzy się katastrofa: choroba, wypadek, utrata wszystkiego”.</dd>
<dt>Uwikłanie / nierozwinięte ja</dt><dd>„Nie wiem, kim jestem bez tej osoby. Jej uczucia są moimi”.</dd>
<dt>Porażka</dt><dd>„Jestem gorszy(-a) od innych i nie odniosę sukcesu”.</dd>
</dl></details>
<details><summary>Zaburzone granice <small>(potrzeba realnych granic)</small></summary>
<dl>
<dt>Roszczeniowość / wielkościowość</dt><dd>„Zasady, które obowiązują innych, mnie nie dotyczą”.</dd>
<dt>Niedostateczna samokontrola</dt><dd>„Nie wytrzymam nudy ani dyskomfortu, muszę mieć to teraz”.</dd>
</dl></details>
<details><summary>Nakierowanie na innych <small>(potrzeba wyrażania siebie)</small></summary>
<dl>
<dt>Podporządkowanie</dt><dd>„Muszę się dostosować, inaczej spotka mnie złość lub odrzucenie”.</dd>
<dt>Samopoświęcenie</dt><dd>„Potrzeby innych są ważniejsze od moich”.</dd>
<dt>Poszukiwanie aprobaty i uznania</dt><dd>„Jestem coś wart(a) tylko wtedy, gdy inni mnie podziwiają”.</dd>
</dl></details>
<details><summary>Nadmierna czujność i zahamowanie <small>(potrzeba spontaniczności i radości)</small></summary>
<dl>
<dt>Negatywizm / pesymizm</dt><dd>„Na pewno pójdzie źle. Lepiej się nie cieszyć”.</dd>
<dt>Zahamowanie emocjonalne</dt><dd>„Okazywanie uczuć jest niebezpieczne albo żenujące”.</dd>
<dt>Nadmierne wymagania</dt><dd>„Muszę spełniać bardzo wysokie standardy, inaczej jestem nic niewart(a)”.</dd>
<dt>Punitywność</dt><dd>„Za błędy należy się kara, także mnie”.</dd>
</dl></details>
<div class="tip">Jeśli wypełniałeś(-aś) kwestionariusz YSQ, porozmawiajmy na sesji o tym, które schematy są u Ciebie najsilniejsze i jak to brzmi w Twoim życiu.</div>`},

{ id: "l2-3", etap: 2, min: 6, tytul: "Jak radzimy sobie ze schematem",
  opis: "Poddanie się, unikanie i nadkompensacja: trzy strategie, które podtrzymują schemat.",
  cwiczenia: ["tryby-ochrona", "mysli"],
  html: `
<p>Kiedy schemat się uruchamia, boli. Dlatego uczymy się z nim radzić. W dzieciństwie te sposoby były najlepszym, co mieliśmy. Dziś często sprawiają, że schemat trwa.</p>
<h3>Trzy strategie</h3>
<p>Przykład dla schematu <b>Wadliwość / wstyd</b> („coś jest ze mną nie tak”):</p>
<div class="cards3">
<div class="mini c-dz"><b>Poddanie się</b><p>Zachowuję się tak, jakby schemat mówił prawdę. Wybieram osoby, które mnie krytykują, i zgadzam się z nimi.</p></div>
<div class="mini c-rs"><b>Unikanie</b><p>Omijam sytuacje, w których schemat mógłby się odezwać: nie zbliżam się do ludzi, nie mówię o sobie, „znieczulam się”.</p></div>
<div class="mini c-kr"><b>Nadkompensacja</b><p>Robię odwrotnie, niż mówi schemat, ale w przesadny sposób: pokazuję wyższość, krytykuję innych, muszę być najlepszy(-a).</p></div>
</div>
<h3>Dlaczego to podtrzymuje schemat?</h3>
<p>Każda z tych strategii przynosi ulgę na chwilę, ale nie daje okazji do nowego doświadczenia. Jeśli nigdy nie pokażę się komuś taki(-a), jaki(-a) jestem, nie przekonam się, że mogę zostać przyjęty(-a).</p>
<div class="note"><b>Chemia schematów.</b> Często najbardziej „iskrzy” z osobami, przy których czujemy się znajomo, czyli takimi, które uruchamiają nasze schematy. Znajome nie zawsze znaczy dobre.</div>
<p>W etapie 3 zobaczysz, że te strategie mają swoje „twarze”: to tryby radzenia sobie.</p>`},

/* ───────────── ETAP 3 ───────────── */
{ id: "l2-4", etap: 2, min: 6, tytul: "Schematy w relacjach",
  opis: "Dlaczego powtarzamy znane scenariusze i jak schematy dwóch osób się zazębiają.",
  cwiczenia: ["kolo"],
  html: `
<p>Schematy najmocniej uruchamiają się w bliskich relacjach: z partnerem, rodzicami, przyjaciółmi, a czasem z szefem. Bliskość dotyka tych samych potrzeb, które kiedyś były niezaspokojone.</p>
<h3>Chemia schematów</h3>
<p>Często najbardziej „iskrzy” z osobami, przy których czujemy się znajomo, czyli takimi, które przypominają dawne relacje. Osoba ze schematem Deprywacji emocjonalnej może czuć silne przyciąganie do kogoś chłodnego i zdystansowanego, a ktoś ciepły i dostępny wydaje się jej „nudny”. Znajome nie zawsze znaczy dobre.</p>
<h3>Jak schematy się zazębiają</h3>
<p>Schemat jednej osoby uruchamia tryb ochronny, a ten trafia w schemat drugiej. Przykład:</p>
<ul>
<li>Ania ma schemat Opuszczenia. Gdy Tomek nie odpisuje, czuje lęk i zaczyna wysyłać wiele wiadomości.</li>
<li>Tomek ma schemat Podporządkowania. Czuje się kontrolowany, więc się wycofuje.</li>
<li>Wycofanie Tomka potwierdza lęk Ani, a jej naciski potwierdzają jego poczucie kontroli.</li>
</ul>
<p>Oboje cierpią, a każde widzi przyczynę w drugim.</p>
<h3>Co pomaga?</h3>
<ul>
<li>Zauważać własny schemat, zanim zaczniemy oceniać drugą osobę.</li>
<li>Mówić o potrzebie, a nie o winie: „Potrzebuję znaku, że wszystko w porządku” zamiast „Ty mnie ignorujesz”.</li>
<li>Szukać relacji, które dają nowe doświadczenie, nawet jeśli na początku wydają się mniej „ekscytujące”.</li>
</ul>
<div class="tip">Jeśli jesteś w terapii par, więcej znajdziesz w module „Dla par”.</div>`},

{ id: "l3-1", etap: 3, min: 5, tytul: "Czym jest tryb?",
  opis: "Różnica między schematem a trybem i cztery grupy trybów.",
  cwiczenia: ["moje-tryby", "tryby-dziecko"],
  html: `
<p>Schemat to skłonność, którą nosimy w sobie stale, jak <b>klimat</b>. Tryb to stan, który jest aktywny <b>tu i teraz</b>, jak dzisiejsza <b>pogoda</b>. W ciągu jednego dnia możemy przechodzić przez kilka trybów.</p>
<p>Najprościej: tryb to <b>ta część mnie, która w tej chwili prowadzi</b>. Myśli, czuje i działa na swój sposób.</p>
<figure>${SVG.tryby}<figcaption>Cztery grupy trybów i Zdrowy Dorosły w centrum.</figcaption></figure>
<h3>Metafora autobusu</h3>
<p>Wyobraź sobie autobus. Za kierownicą powinien siedzieć Zdrowy Dorosły. Pasażerowie (Krytyk, przestraszone Dziecko, Obrońca) czasem krzyczą, a czasem przejmują kierownicę. Terapia uczy, jak zauważyć, kto teraz prowadzi, i jak spokojnie wrócić za kierownicę.</p>
<h3>Cztery grupy</h3>
<ul>
<li><b>Tryby dziecięce</b>: silne, „młode” emocje i potrzeby.</li>
<li><b>Krytyk</b>: surowy głos, który ocenia, wymaga i karze.</li>
<li><b>Tryby radzenia sobie</b>: sposoby ochrony przed bólem (poddanie, unikanie, nadkompensacja).</li>
<li><b>Zdrowy Dorosły</b> i <b>Szczęśliwe Dziecko</b>: części, które chcemy wzmacniać.</li>
</ul>
<div class="tip">Możesz nadać swoim trybom własne nazwy, np. „Mała Ja”, „Pan Wymagający”, „Szklana Ściana”. Własne nazwy łatwiej zapamiętać.</div>`},

{ id: "l3-2", etap: 3, min: 6, tytul: "Tryby dziecięce",
  opis: "Wrażliwe, Rozzłoszczone, Impulsywne i Szczęśliwe Dziecko.",
  cwiczenia: ["tryby-dziecko", "niechce"],
  html: `
<p>Tryby dziecięce to części nas, które czują jak dziecko: mocno, całym ciałem i tu i teraz. Są w nich dawne emocje i potrzeby, które kiedyś zostały bez odpowiedzi.</p>
<div class="mode c-dz"><h4>Wrażliwe Dziecko</h4><p>Czuje smutek, lęk, samotność, wstyd, bezradność. Myśli: „Nikt mnie nie chce”, „Nie dam rady”. <b>Potrzebuje:</b> pocieszenia, bezpieczeństwa, ciepła, zapewnienia, że nie jest samo.</p></div>
<div class="mode c-kr"><h4>Rozzłoszczone Dziecko</h4><p>Czuje złość, frustrację, poczucie niesprawiedliwości. Myśli: „To nie fair!”, „Nikt się ze mną nie liczy”. <b>Potrzebuje:</b> wysłuchania, uznania, że ma prawo do złości, i pomocy, by ją wyrazić bez krzywdzenia.</p></div>
<div class="mode c-em"><h4>Impulsywne Dziecko</h4><p>Chce „tu i teraz”, nie znosi czekania ani dyskomfortu. Myśli: „Należy mi się”, „Mam to gdzieś”. <b>Potrzebuje:</b> życzliwych, ale stanowczych granic i pomocy w odraczaniu.</p></div>
<div class="mode c-zd"><h4>Szczęśliwe Dziecko</h4><p>Czuje radość, ciekawość, lekkość, bliskość. Pojawia się, gdy potrzeby są zaspokojone. Warto je zauważać i zapraszać częściej.</p></div>
<h3>Jak rozpoznać, że mówi Dziecko?</h3>
<p>Sama emocja jeszcze o tym nie przesądza. Smutek po stracie albo złość na realną niesprawiedliwość to często zdrowa reakcja dorosłego. O trybie dziecięcym świadczą raczej:</p>
<ul>
<li><b>siła</b> niewspółmierna do sytuacji,</li>
<li><b>sztywność</b>: trudno się z tego stanu ruszyć, wszystko jest „czarne albo białe”,</li>
<li><b>poczucie bycia młodszym</b>: mniejszym, bezradnym, jak kiedyś.</li>
</ul>
<div class="tip">Zapytaj siebie: <b>„Ile mam teraz lat?”</b>. Jeśli odpowiedź brzmi „siedem” albo „dwanaście”, prawdopodobnie odezwało się Dziecko.</div>`},

{ id: "l3-3", etap: 3, min: 5, tytul: "Krytyk",
  opis: "Surowy głos w głowie: jak go rozpoznać i skąd się wziął.",
  cwiczenia: ["tryby-krytyk", "krytyk"],
  html: `
<p>Krytyk to wewnętrzny głos, który ocenia, wymaga, zawstydza albo karze. Często brzmi jak ktoś z przeszłości: rodzic, nauczyciel, rówieśnicy. Z czasem przejęliśmy jego słowa i mówimy nimi do siebie.</p>
<div class="mode c-kr"><h4>Jak brzmi Krytyk?</h4>
<p>„Musisz”, „powinieneś”, „to za mało”, „znowu zawaliłeś”, „jesteś beznadziejny”, „przesadzasz”, „nie zasługujesz na odpoczynek”.</p>
<p>W ciele: napięcie, skurczenie się, ciężar, chęć schowania się.</p></div>
<h3>Skąd się wziął?</h3>
<p>Krytyk kiedyś próbował chronić: przed odrzuceniem, karą, wyśmianiem. „Jeśli będę bez zarzutu, nikt mnie nie skrytykuje”. Dziś jednak jego sposób kosztuje dużo: napięcie, brak satysfakcji, wstyd, zmęczenie.</p>
<h3>Krytyk a zdrowe standardy</h3>
<table class="tbl">
<tr><th>Krytyk</th><th>Zdrowy Dorosły</th></tr>
<tr><td>„Znowu zawaliłeś, jesteś beznadziejny”</td><td>„Popełniłem błąd. Co mogę poprawić?”</td></tr>
<tr><td>Nigdy nie mówi „wystarczy”</td><td>Wie, kiedy jest dość</td></tr>
<tr><td>Atakuje osobę</td><td>Ocenia zachowanie</td></tr>
<tr><td>Wywołuje wstyd i lęk</td><td>Motywuje życzliwie</td></tr>
</table>
<div class="note"><b>Z Krytykiem się nie negocjuje.</b> W terapii schematów uczymy się stawiać mu granicę: zauważyć go, nazwać i powiedzieć „stop”. Więcej o tym w etapie 5.</div>
<div class="tip">Na początek wystarczy łapać zdania Krytyka i zapisywać je dosłownie. Już samo nazwanie „to mówi Krytyk, nie ja” daje odrobinę dystansu.</div>`},

{ id: "l3-4", etap: 3, min: 6, tytul: "Tryby radzenia sobie",
  opis: "Uległy, Odłączony Obrońca, Samokoiciel i tryby nadkompensacji.",
  cwiczenia: ["tryby-ochrona", "zyski"],
  html: `
<p>Tryby radzenia sobie chronią nas przed bólem Wrażliwego Dziecka i przed atakami Krytyka. Kiedyś były niezbędne. Dziś często odcinają nas od tego, czego naprawdę potrzebujemy.</p>
<div class="mode c-rs"><h4>Uległy</h4><p>Dostosowuje się, żeby uniknąć konfliktu lub odrzucenia. Mówi „tak”, kiedy myśli „nie”. Krótko: spokój. Długo: frustracja i poczucie, że mnie nie ma.</p></div>
<div class="mode c-rs"><h4>Odłączony Obrońca</h4><p>Odcina od uczuć. „Nic nie czuję”, „jest mi wszystko jedno”. Pomaga przetrwać, ale zamyka też drogę do bliskości i radości.</p></div>
<div class="mode c-rs"><h4>Odłączony Samokoiciel</h4><p>Szuka szybkiej ulgi: jedzenie, seriale, telefon, gry, alkohol, praca ponad siły. Na chwilę uspokaja, ale potrzeba nadal czeka.</p></div>
<div class="mode c-rs"><h4>Nadkompensujące</h4><p><b>Samowywyższający się</b> pokazuje wyższość i dystans, żeby nie poczuć się gorszym. <b>Nadkontrolujący Perfekcjonista</b> kontroluje, planuje i poprawia bez końca, żeby nic nie wymknęło się spod kontroli. Bywają też tryby atakujące, które uprzedzają cudzy atak.</p></div>
<h3>Jak z nimi pracujemy?</h3>
<ul>
<li>Doceniamy je: kiedyś pomagały przetrwać.</li>
<li>Uczciwie liczymy zyski i koszty.</li>
<li>Szukamy zdrowszego sposobu zaspokojenia tej samej potrzeby.</li>
</ul>
<div class="tip">Pytanie pomocnicze: „Przed czym ten tryb mnie teraz chroni?”.</div>`},

{ id: "l3-5", etap: 3, min: 5, tytul: "Zdrowy Dorosły",
  opis: "Część, którą wzmacniamy przez całą terapię.",
  cwiczenia: ["tryby-zd", "zasoby", "zd-obraz", "zd-codziennie", "zd-3zdania", "karta"],
  html: `
<p>Zdrowy Dorosły jest w każdym z nas, choć u niektórych ma mało miejsca. To część, która potrafi zatrzymać się, zobaczyć sytuację z dystansu i zadbać o siebie oraz o relacje.</p>
<div class="mode c-zd"><h4>Co robi Zdrowy Dorosły?</h4>
<ul>
<li><b>Zauważa</b>, który tryb się włączył.</li>
<li><b>Rozumie</b> emocje i potrzebę, która za nimi stoi.</li>
<li><b>Troszczy się</b> o Wrażliwe Dziecko: pociesza, uspokaja, jest obok.</li>
<li><b>Stawia granice</b> Krytykowi i Impulsywnemu Dziecku.</li>
<li><b>Ogranicza</b> tryby radzenia sobie, gdy więcej szkodzą, niż pomagają.</li>
<li><b>Wybiera</b> działania zgodne z wartościami i dba też o przyjemność (Szczęśliwe Dziecko).</li>
</ul></div>
<h3>Jak go wzmacniać?</h3>
<ul>
<li>Codziennie zauważaj choć jedną chwilę, w której zachował(a)ś się jak Zdrowy Dorosły.</li>
<li>Przygotuj kartę Zdrowego Dorosłego na sytuacje, które często się powtarzają.</li>
<li>Pomyśl o kimś mądrym i życzliwym (prawdziwym lub z książki). Jak ta osoba spojrzałaby na sytuację?</li>
</ul>
<div class="note">Na początku terapii Zdrowego Dorosłego często „pożycza” terapeuta. Z czasem coraz częściej odzywa się Twój własny głos.</div>`},

{ id: "l3-6", etap: 3, min: 6, tytul: "Błędne koło trybów",
  opis: "Jak tryby nakręcają się nawzajem i gdzie można wyjść z koła.",
  cwiczenia: ["kolo", "pdt"],
  html: `
<p>Tryby rzadko działają w pojedynkę. Najczęściej tworzą koło, które samo się nakręca.</p>
<figure>${SVG.kolo}<figcaption>Typowe błędne koło. Zdrowy Dorosły może wejść w każdym miejscu.</figcaption></figure>
<ol>
<li><b>Wyzwalacz</b>: krytyczna uwaga, brak odpowiedzi, ocena, konflikt.</li>
<li><b>Krytyk i schemat</b>: „Znowu to samo. Jesteś do niczego”.</li>
<li><b>Wrażliwe Dziecko</b>: wstyd, smutek, lęk.</li>
<li><b>Tryb radzenia sobie</b>: wycofanie, odcięcie, praca do nocy, telefon.</li>
<li><b>Skutek</b>: ulga na chwilę, ale potrzeba zostaje niezaspokojona, a schemat się wzmacnia. Koło jest gotowe na następny raz.</li>
</ol>
<h3>Gdzie Zdrowy Dorosły może przerwać koło?</h3>
<ul>
<li>Przy wyzwalaczu: „To tylko mail, nie wyrok”.</li>
<li>Przy Krytyku: „Stop. Nie będę tak do siebie mówić”.</li>
<li>Przy Dziecku: „Widzę, że się boisz. Jestem tu”.</li>
<li>Przy trybie radzenia sobie: „Czego naprawdę teraz potrzebuję?”.</li>
</ul>
<div class="tip">Koło Świadomości to ćwiczenie, które pomaga rozpisać taką sytuację krok po kroku. Warto zacząć od sytuacji, które już minęły i nie są najtrudniejsze.</div>`},

/* ───────────── ETAP 4 ───────────── */
{ id: "l3-7", etap: 3, min: 5, tytul: "Kiedy nic nie czuję: Odłączony Obrońca",
  opis: "Odcięcie od emocji: skąd się bierze, jak je rozpoznać i jak z nim pracujemy.",
  cwiczenia: ["tryby-ochrona", "ugruntowanie"],
  html: `
<p>Czasem w trudnej sytuacji zamiast emocji pojawia się pustka: „Nic nie czuję”, „Jest mi wszystko jedno”, „Mówię o tym jak o pogodzie”. To często Odłączony Obrońca, tryb, który odcina od uczuć, żeby nie bolało.</p>
<h3>Jak go rozpoznać?</h3>
<ul>
<li>Mówisz o trudnych sprawach rzeczowo, bez emocji, albo żartem.</li>
<li>Czujesz pustkę, zmęczenie, „watę” w głowie, odrętwienie ciała.</li>
<li>Uciekasz w racjonalizowanie, zmieniasz temat, „wyłączasz się”.</li>
<li>Bliskość innych wydaje się męcząca albo obojętna.</li>
</ul>
<h3>Skąd się wziął?</h3>
<p>Kiedyś odcięcie było najlepszą ochroną: gdy uczucia były zbyt silne, a nikt nie pomagał ich unieść, albo gdy okazywanie ich było niebezpieczne. Obrońca naprawdę pomagał przetrwać.</p>
<h3>Jak z nim pracujemy?</h3>
<ul>
<li><b>Doceniamy go.</b> Nie wyrzucamy go siłą. Pytamy, przed czym chroni.</li>
<li><b>Negocjujemy.</b> „Czy możesz uchylić drzwi na chwilę? Jeśli będzie za trudno, znów je zamkniesz”.</li>
<li><b>Idziemy powoli.</b> Najpierw ciało (gdzie coś czuję?), potem nazwy emocji, potem wspomnienia.</li>
<li><b>Dbamy o bezpieczeństwo.</b> Gdy emocji robi się za dużo, wracamy do ugruntowania.</li>
</ul>
<div class="note">Odcięcie od uczuć ma swoją cenę: odcina też od radości, bliskości i wiedzy o tym, czego potrzebujemy. Dlatego warto, by Obrońca stopniowo ustępował miejsca Zdrowemu Dorosłemu.</div>
<div class="tip">Pytanie na co dzień: „Gdybym teraz coś czuł(a), co by to było?”.</div>`},

{ id: "l4-1", etap: 4, min: 6, tytul: "Trzy pułapki interpretacji",
  opis: "Katastroficzna, czarnowidzka i wroga: trzy interpretacje i trzy emocje.",
  cwiczenia: ["interpretacja", "mysli"],
  html: `
<p>To, co czujemy, zależy w dużym stopniu od tego, jak tłumaczymy sobie sytuację. Najczęściej wpadamy w trzy rodzaje interpretacji, a każda budzi inną emocję.</p>
<table class="tbl">
<tr><th>Interpretacja</th><th>Jak brzmi</th><th>Emocja</th></tr>
<tr><td><b>Katastroficzna</b></td><td>„Stanie się coś strasznego”, „nie poradzę sobie”</td><td>lęk, panika</td></tr>
<tr><td><b>Czarnowidzka</b></td><td>„Jestem do niczego”, „zawsze tak będzie”</td><td>smutek, przygnębienie</td></tr>
<tr><td><b>Wroga</b></td><td>„Zrobił to specjalnie”, „lekceważą mnie”</td><td>złość, uraza</td></tr>
</table>
<h3>Typowe pułapki myślenia</h3>
<ul>
<li><b>Przepowiadanie przyszłości</b>: „na pewno skończy się źle”.</li>
<li><b>Czytanie w myślach</b>: „wiem, co on sobie myśli”.</li>
<li><b>Przypisywanie złych intencji</b>: „zrobiła to, żeby mi dokuczyć”.</li>
<li><b>Uogólnianie</b>: „zawsze”, „nigdy”, „wszyscy”.</li>
<li><b>Etykietowanie</b>: „jestem nieudacznikiem” zamiast „popełniłem błąd”.</li>
<li><b>Filtr</b>: widzę tylko to, co złe.</li>
<li><b>„Powinności”</b>: „ludzie powinni…”, „tak nie wolno”.</li>
</ul>
<h3>Test kamery</h3>
<p>Co nagrałaby kamera? Kamera rejestruje fakty: słowa, gesty, zdarzenia. Nie nagra „on mnie lekceważy” ani „wszystko się zawali”. To dodaje nasz umysł.</p>
<div class="note"><b>Humor też pomaga.</b> Opowiedz sytuację jak lektor zwiastuna filmowego, narrator filmu przyrodniczego albo autor tabloidowego nagłówka. Gdy coś da się opowiedzieć z przymrużeniem oka, traci część władzy. Przy złości humor ma obniżać napięcie, a nie służyć jako broń.</div>`},

{ id: "l4-2", etap: 4, min: 5, tytul: "Uważność: powrót do teraz",
  opis: "Wahadło czasu i czym naprawdę jest uważność.",
  cwiczenia: ["liscie", "ugruntowanie"],
  html: `
<p>Umysł lubi podróżować w czasie. Przygnębienie ciągnie nas w przeszłość („gdybym wtedy…”), lęk w przyszłość („a co, jeśli…”). Jak wahadło, które rzadko zatrzymuje się w środku, czyli w <b>teraz</b>.</p>
<div class="chain"><span>Przeszłość · żal</span><span>TERAZ</span><span>Przyszłość · lęk</span></div>
<h3>Czym jest uważność?</h3>
<p>To celowe kierowanie uwagi na to, co dzieje się teraz, z ciekawością i bez oceniania. Nie chodzi o to, by „mieć pusty umysł” ani by poczuć się dobrze. Chodzi o to, by zauważać: oddech, ciało, dźwięki, myśli, emocje, i wracać do teraźniejszości za każdym razem, gdy umysł odpłynie.</p>
<h3>Skąd się wzięła?</h3>
<p>Praktyka uważności wywodzi się z tradycji buddyjskich. Do psychologii i medycyny wprowadził ją pod koniec lat 70. Jon Kabat-Zinn w programie redukcji stresu (MBSR). Dziś jest częścią wielu terapii: terapii poznawczej opartej na uważności (MBCT), która pomaga zapobiegać nawrotom depresji, oraz terapii akceptacji i zaangażowania (ACT).</p>
<h3>Mini-ćwiczenie: uważne dłonie (1 minuta)</h3>
<ol>
<li>Połóż dłonie na kolanach albo na stole.</li>
<li>Poczuj ich ciężar, temperaturę, mrowienie, dotyk materiału.</li>
<li>Powoli zaciśnij pięści, poczuj napięcie… i rozluźnij.</li>
<li>Gdy umysł odpłynie, zauważ to i łagodnie wróć do dłoni.</li>
</ol>
<div class="tip">Odpływanie myśli to nie błąd. Każdy powrót to jedno „powtórzenie”, jak na siłowni.</div>`},

{ id: "l4-3", etap: 4, min: 6, tytul: "Dystans do myśli: liście na strumieniu",
  opis: "„Mam myśl, że…” i ćwiczenie obserwowania myśli.",
  cwiczenia: ["liscie"],
  html: `
<p>Na co dzień patrzymy na świat <i>przez</i> myśli, jak przez okulary. Nie widzimy szkieł, tylko to, co pokazują. Myśl „jestem beznadziejny” przestaje być zdarzeniem w głowie, a staje się „prawdą”. W ACT uczymy się patrzeć <i>na</i> myśli, a nie przez nie.</p>
<h3>Krok 1: „Mam myśl, że…”</h3>
<p>Weź myśl, która Cię męczy, np. „Nie dam rady”. Powiedz ją sobie w trzech wersjach:</p>
<ol>
<li>„Nie dam rady”.</li>
<li>„<b>Mam myśl, że</b> nie dam rady”.</li>
<li>„<b>Zauważam, że mam myśl, że</b> nie dam rady”.</li>
</ol>
<p>Czy coś się zmieniło? Zwykle myśl nadal jest, ale robi się odrobinę lżejsza. Jesteś tym, kto ją zauważa.</p>
<h3>Krok 2: Liście na strumieniu (5–10 minut)</h3>
<ol>
<li>Usiądź wygodnie. Zamknij oczy albo patrz w jeden punkt.</li>
<li>Wyobraź sobie, że siedzisz na brzegu spokojnego strumienia. Po wodzie płyną liście.</li>
<li>Każdą myśl, która się pojawi, połóż na liściu i pozwól jej odpłynąć. Słowa, obrazy, wspomnienia, plany, także „to nie działa”.</li>
<li>Nie przyspieszaj i nie zatrzymuj wody. Liście płyną w swoim tempie.</li>
<li>Gdy zauważysz, że wskoczyłeś(-aś) do strumienia i płyniesz z myślą, to naturalne. Wróć na brzeg i połóż tę myśl na liściu.</li>
</ol>
<div class="note"><b>Na początku to się nie udaje i tak ma być.</b> Myśli będą porywać. Celem nie jest pozbycie się myśli ani relaks, tylko <b>zauważanie</b> momentu, w którym nas porwały, i powrót na brzeg. To umiejętność, która rośnie z praktyką: najlepiej codziennie, kilka minut, przez co najmniej dwa tygodnie.</div>`},

{ id: "l4-4", etap: 4, min: 5, tytul: "STOP: przestrzeń między bodźcem a reakcją",
  opis: "Technika z DBT: cztery kroki, które przerywają automatyczne reakcje.",
  cwiczenia: ["stop-act", "interpretacja"],
  html: `
<p>Między tym, co się wydarza, a naszą reakcją jest przestrzeń. Ta myśl, często przypisywana Viktorowi Franklowi, mówi coś bardzo praktycznego: w tej przestrzeni leży nasza wolność wyboru. Kiedy reagujemy automatycznie, tej przestrzeni nie widać. Ćwiczenie STOP pomaga ją odzyskać.</p>
<figure>${SVG.stop}<figcaption>STOP otwiera przestrzeń, w której możesz wybrać reakcję.</figcaption></figure>
<p>STOP to technika z terapii dialektyczno-behawioralnej (DBT), stworzonej przez Marshę Linehan. Ma cztery kroki:</p>
<div class="steps">
<div><b>S – Stop (zatrzymaj się).</b> Zamrzyj na chwilę. Nic nie mów, nic nie rób, nie odpisuj. Nawet kilka sekund przerywa automatyczną reakcję.</div>
<div><b>T – Take a step back (zrób krok w tył).</b> Wycofaj się mentalnie z sytuacji, a jeśli trzeba, także fizycznie: wyjdź do innego pokoju, odsuń się od biurka. Weź kilka spokojnych oddechów, z wydechem dłuższym niż wdech.</div>
<div><b>O – Observe (obserwuj).</b> Zauważ, co się dzieje dookoła i w Tobie. Złap kontakt z teraźniejszością: dotknij czegoś (stołu, oparcia krzesła, własnych dłoni), ponazywaj to, co widzisz i słyszysz, poczuj stopy na podłodze. Nie analizuj, tylko zauważaj.</div>
<div><b>P – Proceed (działaj uważnie).</b> Dopiero teraz zdecyduj, co zrobić. Zapytaj: co pomoże mi w tej sytuacji, a co ją pogorszy? Wybierz działanie zgodne z tym, na czym Ci zależy.</div>
</div>
<div class="note">Najważniejsze jest pierwsze S. Silna emocja popycha do natychmiastowego działania, a samo zatrzymanie daje czas, w którym emocja może trochę opaść.</div>
<div class="tip">Ćwicz STOP także w spokojnych chwilach, np. przed posiłkiem albo po odłożeniu telefonu. Wtedy łatwiej sięgnąć po niego w trudnej sytuacji.</div>`},

{ id: "l4-5", etap: 4, min: 5, tytul: "Okno tolerancji i powrót do tu i teraz",
  opis: "Co robić, gdy emocji jest za dużo albo nic nie czuć.",
  cwiczenia: ["ugruntowanie"],
  html: `
<p>Każdy ma swoje <b>okno tolerancji</b>: zakres pobudzenia, w którym możemy czuć emocje i jednocześnie jasno myśleć. Gdy z niego wypadamy, trudno o rozsądne decyzje.</p>
<figure>${SVG.okno}<figcaption>Okno tolerancji. Terapia stopniowo je poszerza.</figcaption></figure>
<h3>Techniki powrotu (ugruntowanie)</h3>
<ul>
<li><b>5-4-3-2-1</b>: nazwij 5 rzeczy, które widzisz, 4, które słyszysz, 3, które czujesz dotykiem, 2 zapachy i 1 smak.</li>
<li><b>Stopy na podłodze</b>: dociśnij stopy do podłogi, poczuj krzesło pod sobą.</li>
<li><b>Oddech z dłuższym wydechem</b>: wdech na 4, wydech na 6, kilka razy.</li>
<li><b>Chłodna woda</b> na dłonie lub nadgarstki, kubek ciepłej herbaty w dłoniach.</li>
<li><b>Nazywanie</b>: „Jestem w kuchni. Jest wtorek. Mam 35 lat. Jestem bezpieczny(-a)”.</li>
<li><b>Ruch</b>: spacer, przeciągnięcie się, kilka przysiadów.</li>
<li><b>Kotwica</b>: przedmiot, zapach albo zdanie, które kojarzy Ci się z bezpieczeństwem.</li>
</ul>
<div class="note">Ugruntowanie działa najlepiej, gdy ćwiczysz je także w spokojne dni. Wtedy w trudnej chwili ciało „pamięta”, co robić.</div>
<div class="tip">Jeśli emocje są bardzo silne (8–10), najpierw zadbaj o uspokojenie. Wpis do dziennika możesz zrobić później.</div>`},

{ id: "l4-6", etap: 4, min: 5, tytul: "Złość: sygnał, nie wróg",
  opis: "Termometr złości i co robić w każdej strefie.",
  cwiczenia: ["zlosc", "stop-act"],
  html: `
<p>Złość jest zdrową emocją. Mówi: „przekroczono moją granicę”, „to niesprawiedliwe”, „moje potrzeby się nie liczą”. Problem zaczyna się wtedy, gdy rośnie tak szybko, że przejmuje ster, albo gdy tłumimy ją tak długo, aż wybucha.</p>
<h3>Termometr złości</h3>
<div class="thermo">
<div class="z1"><b>0–3 · zielona strefa.</b> Lekka irytacja. Możesz nazwać, co Ci przeszkadza, i spokojnie o tym powiedzieć.</div>
<div class="z2"><b>4–6 · żółta strefa.</b> Ciało się napina, głos twardnieje. Czas na STOP: oddech, krok w tył, nazwanie potrzeby.</div>
<div class="z3"><b>7–10 · czerwona strefa.</b> Trudno myśleć. Nie podejmuj decyzji i nie wysyłaj wiadomości. Zrób przerwę: wyjdź, porusz się, ochłoń. Do rozmowy wróć później.</div>
</div>
<h3>Wczesne sygnały</h3>
<p>Napięte szczęki lub pięści, gorąco na twarzy, przyspieszony oddech, „tunel” w myślach. Im wcześniej je zauważysz, tym łatwiej zawrócić.</p>
<div class="note"><b>Złość często coś przykrywa.</b> Pod nią bywa smutek, lęk, wstyd albo zmęczenie. Zapytaj: „Co jest pod spodem? Czego naprawdę potrzebuję?”.</div>`},

/* ───────────── ETAP 5 ───────────── */
{ id: "l4-7", etap: 4, min: 5, tytul: "Życzliwość wobec siebie",
  opis: "Samowspółczucie jako przeciwwaga dla Krytyka: czym jest, a czym nie jest.",
  cwiczenia: ["troska", "listy"],
  html: `
<p>Wiele osób umie być życzliwych dla innych, a dla siebie ma tylko głos Krytyka. Samowspółczucie to umiejętność traktowania siebie w trudnej chwili tak, jak potraktowalibyśmy bliskiego przyjaciela.</p>
<h3>Trzy elementy</h3>
<ul>
<li><b>Uważność:</b> zauważam, że jest mi trudno, zamiast udawać, że nic się nie dzieje, albo tonąć w emocjach.</li>
<li><b>Wspólnota doświadczenia:</b> pamiętam, że błędy, porażki i ból są częścią życia każdego człowieka. Nie jestem w tym sam(a).</li>
<li><b>Życzliwość:</b> mówię do siebie ciepło i wspierająco, zamiast oceniać i karać.</li>
</ul>
<h3>Czym samowspółczucie nie jest</h3>
<ul>
<li>To nie użalanie się nad sobą. Uznaję trudność i szukam, co mogę zrobić.</li>
<li>To nie pobłażanie. Życzliwy przyjaciel też powie: „Spróbuj jeszcze raz”.</li>
<li>To nie słabość. Badania pokazują, że osoby życzliwe dla siebie łatwiej podnoszą się po porażkach.</li>
</ul>
<h3>Ćwiczenie na trudną chwilę (1 minuta)</h3>
<ol>
<li>Połóż dłoń na sercu albo na ramieniu.</li>
<li>Powiedz w myślach: „To jest trudna chwila”.</li>
<li>„Inni też to przeżywają. Nie jestem w tym sam(a)”.</li>
<li>„Czego teraz potrzebuję? Co powiedziałbym/powiedziałabym przyjacielowi?”. I powiedz to sobie.</li>
</ol>
<div class="note">Na początku Krytyk może protestować („rozczulasz się”). To znak, że trafiliśmy w ważne miejsce. Ćwicz mimo to.</div>`},

{ id: "l5-1", etap: 5, min: 6, tytul: "Granice dla Krytyka",
  opis: "Jak rozmawiać z Krytykiem z pozycji Zdrowego Dorosłego.",
  cwiczenia: ["krytyk", "karta", "dowody", "listy"],
  html: `
<p>Gdy już umiesz rozpoznać Krytyka, czas na następny krok: postawić mu granicę. Nie chodzi o to, by pozbyć się ambicji czy wysokich standardów, tylko o to, by ustalał je Zdrowy Dorosły, a nie Krytyk.</p>
<h3>Cztery kroki</h3>
<ol>
<li><b>Zauważ i nazwij:</b> „To mówi Krytyk”.</li>
<li><b>Sprawdź źródło:</b> „Czyim głosem to brzmi? Skąd to znam?”.</li>
<li><b>Postaw granicę:</b> krótko i stanowczo: „Stop. Nie będziesz tak do mnie mówić. Zrobiłem(-am), co mogłem(-am)”.</li>
<li><b>Zwróć się do Dziecka:</b> ciepło: „Nie jesteś beznadziejny(-a). Masz prawo do błędu i odpoczynku”.</li>
</ol>
<div class="note"><b>Krytyk nie lubi granic.</b> Może na początku zrobić się głośniejszy. To dobry znak: znaczy, że coś się zmienia. Wytrwałość ma tu większe znaczenie niż siła.</div>
<h3>Co pomaga</h3>
<ul>
<li><b>Karta wspierająca</b> z gotowymi zdaniami na typowe ataki Krytyka.</li>
<li><b>Lista dowodów</b>: codziennie zapisuj 3 rzeczy, które zrobiłeś(-aś), także drobne.</li>
<li><b>Nagranie</b> głosu terapeuty albo własnego Zdrowego Dorosłego do odsłuchania w trudnej chwili.</li>
<li><b>List do Krytyka</b> (do nikogo niewysyłany): co już nie będzie tak jak dawniej.</li>
</ul>`},

{ id: "l5-2", etap: 5, min: 6, tytul: "Troska o Wrażliwe Dziecko",
  opis: "Jak Zdrowy Dorosły może dać sobie to, czego kiedyś zabrakło.",
  cwiczenia: ["troska", "listy", "bezpieczne"],
  html: `
<p>To serce terapii schematów. Wrażliwe Dziecko niesie dawny ból, ale też naszą wrażliwość, czułość i zdolność do bliskości. Nie chodzi o to, by je uciszyć, tylko by wreszcie dostało to, czego potrzebowało.</p>
<p>Na sesjach terapeuta najpierw sam „opiekuje się” Dzieckiem: w rozmowie, w wyobraźni, na krzesłach. Z czasem tę rolę coraz częściej przejmuje Twój Zdrowy Dorosły.</p>
<h3>Co Dziecko potrzebuje usłyszeć?</h3>
<ul>
<li>„Widzę, że się boisz. Jestem tu z tobą. Nie jesteś sam(a)”.</li>
<li>„To nie twoja wina. Byłeś(-aś) dzieckiem”.</li>
<li>„Masz prawo czuć to, co czujesz”.</li>
<li>„Jesteś w porządku taki(-a), jaki(-a) jesteś”.</li>
</ul>
<h3>Codzienne gesty troski</h3>
<p>Jedna mała, stała rzecz dziennie, którą robisz <i>dla</i> swojego Dziecka: ciepła herbata w ulubionym kubku, koc, spacer, ulubiona muzyka, zdjęcie siebie z dzieciństwa w telefonie, życzliwe słowo przed snem.</p>
<h3>List do Małego Ja</h3>
<p>Napisz do siebie z dzieciństwa: co wiesz teraz, czego wtedy nie wiedziałeś(-aś), co chcesz mu powiedzieć i co obiecujesz.</p>
<div class="note">Na początku takie zdania mogą brzmieć sztucznie albo wywołać smutek. To naturalne. Smutek, który ktoś przyjmuje z troską, jest częścią zdrowienia.</div>`},

{ id: "l5-3", etap: 5, min: 5, tytul: "Praca w wyobraźni i na krzesłach",
  opis: "Czego się spodziewać podczas tych technik i jak o siebie zadbać.",
  cwiczenia: ["bezpieczne", "ugruntowanie"],
  html: `
<p>W terapii schematów nie tylko rozmawiamy o emocjach. Pracujemy z nimi bezpośrednio, bo schematy zmieniają się najbardziej wtedy, gdy coś <b>przeżyjemy</b> na nowo, a nie tylko zrozumiemy.</p>
<h3>Praca w wyobraźni (reskrypcja)</h3>
<p>Z zamkniętymi oczami wracasz do trudnej sceny z przeszłości. W pewnym momencie do sceny wchodzi ktoś, kto chroni i pociesza: najpierw terapeuta, później Twój Zdrowy Dorosły. Dziecko dostaje to, czego wtedy zabrakło. Dzięki temu zmienia się emocjonalne znaczenie wspomnienia, choć same fakty zostają.</p>
<h3>Praca na krzesłach</h3>
<p>Różne tryby dostają osobne krzesła. Możesz usiąść na krześle Krytyka i powiedzieć jego słowa, a potem przesiąść się i odpowiedzieć mu jako Zdrowy Dorosły. To pomaga zobaczyć, że Krytyk to tylko jedna część, a nie całe „ja”.</p>
<h3>Bezpieczeństwo</h3>
<ul>
<li>Zawsze możesz powiedzieć „stop” albo otworzyć oczy.</li>
<li>Tempo dopasowujemy do Ciebie. Zaczynamy od łagodniejszych sytuacji.</li>
<li>Na końcu wracamy do tu i teraz i sprawdzamy, jak się czujesz.</li>
</ul>
<div class="tip">Po takiej sesji zaplanuj coś spokojnego: spacer, ciepły posiłek, odpoczynek. Emocje mogą „pracować” jeszcze przez dzień lub dwa. To normalne.</div>`},

{ id: "l5-6", etap: 5, min: 5, tytul: "Eksperymenty: sprawdzam schemat w praktyce",
  opis: "Dlaczego nowe doświadczenie zmienia schemat skuteczniej niż przekonywanie.",
  cwiczenia: ["eksperyment", "asertywnosc"],
  html: `
<p>Schematy trwają między innymi dlatego, że unikamy sytuacji, które mogłyby je podważyć. Jeśli wierzę, że „gdy poproszę o pomoc, uznają mnie za słabego”, to nie proszę, więc nigdy się nie przekonam, że jest inaczej.</p>
<h3>Czym jest eksperyment behawioralny?</h3>
<p>To zaplanowany, bezpieczny test. Zapisujesz przekonanie i przewidywanie, robisz coś inaczej niż zwykle, a potem porównujesz przewidywanie z tym, co się naprawdę wydarzyło. Głowa może przekonywać długo, ale ciało i emocje zmieniają się najbardziej pod wpływem nowego doświadczenia.</p>
<h3>Jak planować?</h3>
<ul>
<li><b>Małe kroki.</b> Zacznij od sytuacji, które budzą umiarkowany lęk (3–5/10), a nie najtrudniejszych.</li>
<li><b>Konkret.</b> Co dokładnie zrobię, kiedy i z kim.</li>
<li><b>Mierzalne przewidywanie.</b> Po czym poznam, że sprawdziło się to, czego się boję?</li>
<li><b>Bez trybów ochronnych.</b> Nie „zabezpieczaj się” przesadnymi przeprosinami czy unikaniem wzroku. Inaczej nie wiadomo, co zadziałało.</li>
</ul>
<div class="note"><b>Nie ma nieudanych eksperymentów.</b> Gdy przewidywanie się sprawdzi, też uczysz się czegoś ważnego: jak sobie z tym radzisz i co możesz zrobić inaczej. Omówimy to na sesji.</div>`},

{ id: "l5-7", etap: 5, min: 6, tytul: "Asertywność: mówię, czego potrzebuję",
  opis: "Jak wyrażać potrzeby, odmawiać i stawiać granice bez ataku i bez uległości.",
  cwiczenia: ["asertywnosc", "niechce"],
  html: `
<p>Asertywność to głos Zdrowego Dorosłego w relacjach: mówię, czego potrzebuję, i szanuję potrzeby drugiej osoby. Nie jest ani uległością (moje potrzeby się nie liczą), ani atakiem (liczą się tylko moje).</p>
<table class="tbl">
<tr><th>Uległość</th><th>Asertywność</th><th>Atak</th></tr>
<tr><td>„Dobrze, nie ma problemu” (choć jest)</td><td>„Tym razem nie dam rady”</td><td>„Zawsze zwalasz wszystko na mnie!”</td></tr>
</table>
<h3>Komunikat „ja”</h3>
<div class="say">„Kiedy <b>[konkretna sytuacja]</b>, czuję <b>[emocja]</b>. Potrzebuję <b>[potrzeba]</b>. Czy możesz <b>[konkretna prośba]</b>?”</div>
<p>Przykład: „Kiedy w ostatniej chwili zmieniasz plany, czuję zawód. Potrzebuję przewidywalności. Czy możesz dać mi znać dzień wcześniej?”.</p>
<h3>Odmowa</h3>
<ul>
<li>Krótko, bez długich tłumaczeń: „Nie, dziękuję”, „Tym razem nie”.</li>
<li>Możesz zaproponować alternatywę: „Nie w sobotę, ale mogę w niedzielę”.</li>
<li>Gdy ktoś naciska, powtórz spokojnie to samo zdanie (technika „zdartej płyty”).</li>
</ul>
<h3>Poczucie winy</h3>
<p>Po postawieniu granicy często pojawia się poczucie winy albo głos Krytyka: „Jesteś egoistą”. To nie dowód, że zrobiłeś(-aś) coś złego. To stary schemat, który przyzwyczaił się, że Twoje potrzeby są na końcu.</p>
<div class="tip">Zacznij od łatwiejszych osób i małych spraw. Asertywność to umiejętność, która rośnie z praktyką.</div>`},

{ id: "l5-4", etap: 5, min: 6, tytul: "Wartości i małe kroki",
  opis: "Kompas wartości i jak zamieniać go na działanie.",
  cwiczenia: ["wartosci", "radosc", "czas"],
  html: `
<p>Wartości to kierunki, które nadają życiu sens: jaką osobą chcę być, co jest dla mnie ważne. W przeciwieństwie do celów nie da się ich „odhaczyć”. Celem jest pójść na spacer z przyjacielem, wartością jest bycie bliskim, uważnym przyjacielem.</p>
<h3>Cztery obszary</h3>
<ul>
<li><b>Relacje</b>: partner, rodzina, przyjaciele.</li>
<li><b>Praca i rozwój</b>: nauka, kompetencje, twórczość.</li>
<li><b>Zdrowie i odpoczynek</b>: ciało, sen, ruch, regeneracja.</li>
<li><b>Przyjemność i radość</b>: pasje, zabawa, natura, kultura.</li>
</ul>
<h3>Przybliża czy oddala?</h3>
<p>W trudnej sytuacji zapytaj: „Czy to, co teraz robię, przybliża mnie do tego, co ważne, czy oddala?”. Tryby radzenia sobie często dają ulgę, ale oddalają.</p>
<h3>Małe kroki</h3>
<p>Do każdej ważnej wartości dobierz krok w <b>wersji minimalnej</b>: coś na 2–10 minut, wykonalne nawet w gorszy dzień. Na przykład zamiast „będę częściej spotykać się ze znajomymi”: „dziś napiszę do jednej osoby”.</p>
<div class="tip">Ćwiczenie „Moje 80. urodziny”: wyobraź sobie swoje 80. urodziny. Co chciałbyś(-abyś), żeby bliscy powiedzieli o tym, jaką osobą byłeś(-aś)?</div>`},

{ id: "l5-5", etap: 5, min: 5, tytul: "Utrwalanie zmian i trudniejsze dni",
  opis: "Schematy słabną, ale nie znikają. Jak przygotować się na nawroty.",
  cwiczenia: ["plan", "zasoby"],
  html: `
<p>Schematy rzadko znikają zupełnie. Z czasem uruchamiają się rzadziej, słabiej i krócej, a Ty szybciej je rozpoznajesz. To właśnie jest zmiana.</p>
<h3>Nawrót to nie porażka</h3>
<p>W okresach stresu, zmęczenia, choroby czy zmian w życiu stare wzorce mogą wrócić. To nie znaczy, że terapia „nie zadziałała”. To sygnał, by sięgnąć po narzędzia, które już znasz.</p>
<h3>Mój plan na trudniejsze dni</h3>
<ul>
<li><b>Sygnały ostrzegawcze:</b> po czym poznam, że schemat znowu przejmuje ster? (np. wycofuję się, pracuję do nocy, Krytyk głośnieje)</li>
<li><b>Co pomaga:</b> które ćwiczenia działają u mnie najlepiej?</li>
<li><b>Kogo mogę poprosić o wsparcie?</b></li>
<li><b>Karta Zdrowego Dorosłego</b> na najczęstsze sytuacje.</li>
</ul>
<h3>Co zostaje po terapii</h3>
<ul>
<li>Regularne krótkie „pauzy”, czyli sprawdzanie emocji i potrzeb.</li>
<li>Koło Świadomości w trudniejszych sytuacjach.</li>
<li>Codzienne dbanie o przyjemność i odpoczynek (Szczęśliwe Dziecko).</li>
</ul>
<div class="note">Warto co jakiś czas przeczytać na nowo swoje wpisy z początku terapii. Często dopiero wtedy widać, jak długą drogę udało się przejść.</div>`},

/* ───────────── PARY ───────────── */
{ id: "p-1", etap: 6, min: 6, tytul: "Terapia schematów dla par",
  opis: "Dwie grupy potrzeb i dlaczego w parze tryby nakręcają się nawzajem.",
  cwiczenia: ["cykl-para", "gora-lodowa"],
  html: `
<p>W związku spotykają się nie tylko dwie osoby, ale też ich schematy i tryby. Kiedy schemat jednej osoby się uruchamia, jej tryb radzenia sobie często uruchamia schemat drugiej. Tak powstaje cykl, który para zna aż za dobrze.</p>
<h3>Dwie grupy potrzeb</h3>
<div class="cards3 two">
<div class="mini c-dz"><b>Więź (strona niebieska)</b><p>Bliskość, bezpieczeństwo, przynależność. Emocje: smutek, lęk, tęsknota. Gdy potrzeba czeka, wycofujemy się lub przylegamy.</p></div>
<div class="mini c-kr"><b>Samostanowienie (strona czerwona)</b><p>Autonomia, wpływ, szacunek. Emocje: złość, frustracja. Gdy potrzeba czeka, atakujemy lub kontrolujemy.</p></div>
</div>
<p>Zdrowy związek potrzebuje obu: bliskości i własnej przestrzeni. Kłopoty zaczynają się, gdy jedna strona dominuje albo gdy partnerzy reagują z przeciwnych stron.</p>
<h3>Najczęstszy taniec: pogoń i wycofanie</h3>
<p>Jedna osoba (często z lękiem przed opuszczeniem) naciska, krytykuje, domaga się rozmowy. Druga (często z lękiem przed kontrolą lub krytyką) wycofuje się, milknie, wychodzi. Im bardziej jedna goni, tym bardziej druga ucieka, i odwrotnie.</p>
<div class="note">Celem terapii nie jest ustalenie, kto ma rację. Chodzi o to, by oboje zobaczyli cykl jako <b>wspólnego przeciwnika</b> i nauczyli się go przerywać.</div>`},

{ id: "p-2", etap: 6, min: 5, tytul: "Jak przerwać cykl kłótni",
  opis: "Umówiona przerwa, STOP i powrót do rozmowy.",
  cwiczenia: ["przerwa"],
  html: `
<p>Kiedy cykl trybów już się rozkręcił, rozmowa rzadko pomaga. Obie osoby są wtedy poza oknem tolerancji. Lepiej przerwać i wrócić, gdy Zdrowi Dorośli są „na miejscu”.</p>
<h3>Umówiona przerwa (4 etapy)</h3>
<ol>
<li><b>Sygnał.</b> Ustalcie zawczasu słowo lub gest, np. „Przerwa” albo „Czerwona strefa”. Każde z Was może go użyć.</li>
<li><b>Rozejście się.</b> Idziecie do osobnych pomieszczeń na umówiony czas (zwykle 20–30 minut). Bez kończenia zdania, bez trzaskania drzwiami.</li>
<li><b>STOP w samotności.</b> Oddech, ciało, „który tryb się włączył?”, „czego potrzebuję?”. Nie układaj w głowie kolejnych argumentów.</li>
<li><b>Powrót.</b> Wracacie o umówionej porze. Zaczyna ten, kto poprosił o przerwę: „Jestem gotowy(-a) porozmawiać” albo „Potrzebuję jeszcze 15 minut”.</li>
</ol>
<div class="note"><b>Przerwa to nie ucieczka.</b> Różni się od wycofania tym, że jest umówiona i kończy się powrotem.</div>
<h3>Wagi: wczesne sygnały</h3>
<p>Każde z Was może spisać swoje wczesne sygnały: głos, ciało, myśli. Im wcześniej poprosicie o przerwę, tym łatwiej wrócić.</p>`},

{ id: "p-3", etap: 6, min: 5, tytul: "Góra lodowa: co jest pod złością",
  opis: "Co widać na powierzchni, a co kryje się pod spodem.",
  cwiczenia: ["gora-lodowa"],
  html: `
<p>W kłótni widzimy zwykle tylko czubek góry lodowej: złość, krzyk, sarkazm albo zamknięcie się w sobie. Pod powierzchnią kryją się emocje Wrażliwego Dziecka i potrzeba, która czeka na odpowiedź.</p>
<figure>${SVG.gora}<figcaption>Złość na wierzchu, smutek i lęk pod spodem.</figcaption></figure>
<h3>Dwa układy</h3>
<ul>
<li><b>Złość na wierzchu.</b> Pod nią smutek, lęk, poczucie odrzucenia. „Krzyczę, bo boję się, że mnie nie kochasz”.</li>
<li><b>Smutek na wierzchu.</b> Pod nim złość, której nie wolno pokazać. „Płaczę i wycofuję się, bo nie umiem powiedzieć, że to mnie wkurzyło”.</li>
</ul>
<h3>Jak to powiedzieć partnerowi?</h3>
<p>Zamiast mówić z czubka góry („Ty nigdy…!”), spróbuj z jej podstawy:</p>
<div class="say">„Kiedy <b>[sytuacja]</b>, na wierzchu czuję <b>[złość]</b>, ale pod spodem jest <b>[smutek / lęk]</b>. Potrzebuję <b>[bliskości / szacunku / zapewnienia]</b>”.</div>
<div class="tip">Taki komunikat trudniej odeprzeć, a łatwiej przyjąć. Zaprasza partnera do Zdrowego Dorosłego, a nie do obrony.</div>`},

{ id: "p-4", etap: 6, min: 5, tytul: "Rozmowa partnerska",
  opis: "Struktura rozmowy, w której oboje są wysłuchani.",
  cwiczenia: ["rozmowa"],
  html: `
<p>Rozmowa partnerska to umówiona forma rozmowy o trudnych sprawach. Jej zasady chronią przed wejściem w stary cykl.</p>
<h3>Etap 1: Mówiący</h3>
<ul>
<li>Mówi o sobie: o swoich emocjach i potrzebach, nie o wadach partnera.</li>
<li>Używa komunikatu „ja”: „Kiedy…, czuję…, potrzebuję…”.</li>
<li>Mówi krótko: jedna sprawa na raz.</li>
</ul>
<h3>Etap 2: Słuchający</h3>
<ul>
<li>Słucha, nie przerywa, nie broni się.</li>
<li>Powtarza własnymi słowami, co usłyszał: „Czy dobrze rozumiem, że…?”.</li>
<li>Docenia uczucia partnera, nawet jeśli widzi sytuację inaczej: „Rozumiem, że to było dla ciebie przykre”.</li>
</ul>
<h3>Zamiana ról</h3>
<p>Po kilku minutach zamieniacie się. Dopiero gdy oboje czujecie się wysłuchani, możecie szukać rozwiązań.</p>
<div class="note">Na początku rozmowa może wydawać się sztuczna. To jak nauka tańca: najpierw liczymy kroki, potem przychodzi płynność.</div>`},
/* ───────────── SEN · WCZEŚNIEJSZY KONIEC DNIA ───────────── */
{ id: "sn-1", etap: 8, min: 6, tytul: "Dlaczego jestem niewyspany(-a), choć odsypiam?",
  opis: "Dwa zegary snu, dług senny i weekendowy jet lag.",
  cwiczenia: ["sen-dziennik"],
  html: `
<p>Jeśli w tygodniu śpisz 4–5 godzin, a w weekend 12–14, to brzmi jak sprawiedliwa wymiana. Organizm liczy to jednak inaczej. Odsypianie spłaca tylko część długu, a do tego przesuwa Twój wewnętrzny zegar jeszcze później.</p>
<h3>Dwa mechanizmy, które sterują snem</h3>
<div class="cards3 two">
<div class="mini c-dz"><b>Głód snu</b><p>Im dłużej nie śpisz, tym większa senność. Długi sen w weekend „wyzerowuje” ten głód, więc w niedzielę wieczorem trudno poczuć zmęczenie.</p></div>
<div class="mini c-em"><b>Zegar biologiczny</b><p>Ustawia, kiedy czujesz się rześko, a kiedy senność. Najmocniej nastawia go światło rano. Gdy wstajesz w południe, zegar przesuwa się później.</p></div>
</div>
<figure>${SVG.senTydzien}<figcaption>Typowy tydzień z dzienniczka: krótkie noce w tygodniu i bardzo długie w weekend.</figcaption></figure>
<h3>Społeczny jet lag</h3>
<p>Kiedy w tygodniu środek Twojego snu wypada około 8:00, a w weekend około 11:00, to tak, jakby co piątek lecieć do innej strefy czasowej i w poniedziałek wracać. Stąd poniedziałkowe „zombie”, gorsza koncentracja i to, że wieczorem znowu nie czujesz senności.</p>
<div class="note">Dzienniczek snu w aplikacji sam liczy średni sen, różnicę tydzień–weekend i noce poniżej 6 godzin. Po dwóch tygodniach zobaczysz swój własny wzór.</div>
<h3>Co z tego wynika?</h3>
<ul>
<li>Twój problem to nie „nie mogę zasnąć”, tylko <b>za późno kończę dzień</b>.</li>
<li>Pierwszym krokiem jest <b>stała godzina wstawania</b>, także w weekend. To ona ustawia zegar.</li>
<li>Pora zasypiania przesuwa się potem stopniowo, sama z siebie i dzięki małym krokom.</li>
</ul>`},

{ id: "sn-2", etap: 8, min: 5, tytul: "Błędne koło późnych nocy",
  opis: "Dlaczego wieczór tak wciąga i jak to się samo nakręca.",
  cwiczenia: ["sen-bilans"],
  html: `
<p>Późne kończenie dnia rzadko jest „lenistwem” albo brakiem silnej woli. Zwykle to koło, które samo się kręci.</p>
<figure>${SVG.senKolo}<figcaption>Każdy element koła wzmacnia następny.</figcaption></figure>
<h3>Dlaczego wieczór tak wciąga?</h3>
<ul>
<li><b>Wieczór to „mój czas”.</b> Po dniu obowiązków to jedyna pora bez wymagań. Kończenie go wydaje się stratą.</li>
<li><b>Wciągnięcie w zadanie.</b> Kiedy coś Cię zainteresuje, uwaga zawęża się do tej jednej rzeczy. Czas przestaje płynąć, a sygnały zmęczenia są słabo słyszalne.</li>
<li><b>„Jeszcze tylko…”</b> Zawsze jest jeszcze jeden odcinek, jeszcze jedna poprawka, jeszcze jeden poziom. Nie ma naturalnego punktu „koniec”.</li>
<li><b>Nagroda teraz, koszt jutro.</b> Przyjemność jest natychmiastowa, a zmęczenie przychodzi dopiero rano.</li>
</ul>
<div class="note">Tak działa uwaga wielu osób. Dlatego zamiast liczyć na to, że „tym razem się zmuszę”, budujemy <b>zewnętrzne sygnały i gotowe plany</b>, które robią część pracy za Ciebie.</div>
<h3>Twoje „za” i „przeciw”</h3>
<p>Późne noce coś Ci dają, inaczej by ich nie było. Warto to uczciwie zapisać, razem z kosztami. Pomoże w tym ćwiczenie „Bilans późnych nocy”.</p>`},

{ id: "sn-3", etap: 8, min: 6, tytul: "Kotwica i małe kroki",
  opis: "Stała pora wstawania, światło rano i przesuwanie wieczoru po 15 minut.",
  cwiczenia: ["sen-plan", "sen-krok"],
  html: `
<p>Nie przestawimy snu z 4:30 na 23:30 w jeden wieczór. Organizm na to nie pozwoli. Przesuwamy go małymi krokami, a punktem oparcia jest kotwica.</p>
<h3>1. Kotwica: stała pora wstawania</h3>
<p>Wybierz godzinę wstawania, którą utrzymasz <b>7 dni w tygodniu</b>. W weekend najwyżej godzinę później. To najważniejszy element całego planu.</p>
<h3>2. Światło rano</h3>
<p>Przez 15–30 minut po wstaniu wyjdź na zewnątrz albo usiądź przy oknie. Poranne światło przesuwa zegar biologiczny wcześniej, więc wieczorem senność przychodzi szybciej.</p>
<h3>3. Wieczór po 15 minut</h3>
<p>Pora kładzenia się przesuwa się o 15 minut co 3–4 dni, jeśli poprzedni krok się udał. Gdy było trudno, zostajesz na tym samym kroku dłużej. To nie porażka, tylko tempo dopasowane do Ciebie.</p>
<figure>${SVG.senSchody}<figcaption>Kotwica stoi w miejscu, a pora snu schodzi po schodkach.</figcaption></figure>
<h3>4. Nagroda rano</h3>
<p>Zaplanuj coś miłego na pierwsze pół godziny dnia: ulubioną kawę na zewnątrz, odcinek podcastu, krótką grę. Poranek ma też być „Twoim czasem”, a nie tylko karą za wieczór.</p>
<div class="tip">Weekendowe odsypianie ograniczamy stopniowo. Zamiast 12 godzin, najpierw 10, potem wstawanie najwyżej godzinę po kotwicy. Krótka drzemka (do 20 minut, przed 15:00) jest w porządku.</div>`},

{ id: "sn-4", etap: 8, min: 7, tytul: "Lądowanie: jak skończyć dzień na czas",
  opis: "Alarmy schodkowe, notatka-stop, rytuał i plany „jeśli…, to…”.",
  cwiczenia: ["sen-ladowanie", "sen-notatka", "sen-rytual", "sen-jesli"],
  html: `
<p>Samolot nie zatrzymuje się w powietrzu. Podchodzi do lądowania stopniowo. Wieczór działa tak samo: trudno przerwać coś w pół zdania, łatwiej wylądować w kilku etapach.</p>
<figure>${SVG.senAlarmy}<figcaption>Trzy alarmy przed planową porą kładzenia się.</figcaption></figure>
<h3>Trzy alarmy</h3>
<div class="cards3">
<div class="mini c-dz"><b>−90 min: Wybierz miejsce lądowania</b><p>Zdecyduj, na czym skończysz: ten rozdział, ta funkcja, ten odcinek. Nie zaczynaj niczego nowego.</p></div>
<div class="mini c-em"><b>−60 min: Koniec dnia</b><p>Zapisz notatkę-stop, zamknij laptopa, odłóż telefon do ładowania poza sypialnią.</p></div>
<div class="mini c-zd"><b>−30 min: Łazienka</b><p>Rytuał wieczorny: przyciemnione światło, prysznic, coś spokojnego na papierze.</p></div>
</div>
<p>Ustaw alarmy w telefonie z tymi nazwami. Sama nazwa przypomina, co masz zrobić, gdy uwaga jest jeszcze w zadaniu.</p>
<h3>Notatka-stop</h3>
<p>Najtrudniej przerwać, gdy w głowie zostaje „gdzie ja byłem(-am)?”. Zapisz w 2 minuty: <b>co zrobiłem(-am)</b>, <b>od czego jutro zacznę</b>, <b>czego nie mogę zapomnieć</b>. Głowa dostaje sygnał, że nic nie przepadnie.</p>
<h3>Plany „jeśli…, to…”</h3>
<p>Przygotuj odpowiedź z góry na sytuacje, w których zwykle przegrywasz z wieczorem:</p>
<div class="say">„<b>Jeśli</b> o 23:00 pomyślę »jeszcze tylko jeden odcinek«, <b>to</b> zapiszę go na jutro i zamknę laptopa”.</div>
<h3>Otoczenie</h3>
<ul>
<li>Ładowarka telefonu poza sypialnią.</li>
<li>Automatyczne wyłączanie routera, konsoli albo aplikacji o stałej porze.</li>
<li>Ciepłe, przyciemnione światło po alarmie „Koniec dnia”.</li>
</ul>`},

{ id: "sn-5", etap: 8, min: 6, tytul: "Sen we dwoje i trudne noce",
  opis: "Wspólna umowa z partnerem(-ką), eksperyment i plan na gorsze dni.",
  cwiczenia: ["sen-umowa", "sen-eksperyment", "sen-trudne"],
  html: `
<p>Kiedy obie osoby kładą się późno, łatwo wciągać się nawzajem: „jeszcze jeden odcinek razem”. Zmiana idzie szybciej, gdy gracie do jednej bramki.</p>
<h3>Umowa we dwoje</h3>
<div class="cards3">
<div class="mini c-dz"><b>Wspólny cel</b><p>Co chcemy mieć z wcześniejszych wieczorów? Więcej energii, wspólne poranki, mniej kłótni ze zmęczenia.</p></div>
<div class="mini c-zd"><b>Wspólne sygnały</b><p>Jeden alarm „Koniec dnia” dla obojga. Wspólny rytuał zamiast wspólnego serialu do 3:00.</p></div>
<div class="mini c-em"><b>Wsparcie bez kontroli</b><p>Umówione zdanie przypomnienia, np. „Lądujemy?”. Bez wypominania i bez pilnowania.</p></div>
</div>
<h3>Eksperyment na 2 tygodnie</h3>
<p>Zamiast obiecywać sobie zmianę na zawsze, zrób eksperyment: przez 2 tygodnie trzymasz się planu i notujesz senność, nastrój i koncentrację. Potem porównujesz z tygodniami „przed”. Twoje dane są lepszym argumentem niż jakakolwiek rada.</p>
<h3>Trudne noce się zdarzą</h3>
<p>Premiera gry, wyjazd, termin w pracy, choroba. Jedna późna noc nie przekreśla planu. Ważne, co robisz <b>następnego dnia</b>:</p>
<ul>
<li>Wstajesz o kotwicy, nawet po krótkiej nocy (możesz dodać krótką drzemkę).</li>
<li>Wychodzisz na światło rano.</li>
<li>Wieczorem wracasz do swojego kroku, bez „odrabiania” i bez kary.</li>
</ul>
<div class="note">Zapisz w ćwiczeniu „Plan na trudne noce” swoje sygnały ostrzegawcze i to, co pomaga Ci wrócić na tor. Przyda się, gdy będzie gorszy tydzień.</div>`},

{ id: "s-1", etap: 7, min: 8, tytul: "Słowniczek pojęć",
  opis: "Krótkie wyjaśnienia najważniejszych pojęć terapii schematów.",
  cwiczenia: [],
  html: `
<dl>
<dt>Schemat</dt><dd>Głęboki wzorzec wspomnień, emocji, odczuć w ciele i przekonań o sobie i świecie, który powstał w dzieciństwie lub młodości i uruchamia się w podobnych sytuacjach dziś.</dd>
<dt>Tryb</dt><dd>Stan „tu i teraz”: ta część mnie, która w tej chwili prowadzi, czyli myśli, czuje i działa na swój sposób.</dd>
<dt>Potrzeby emocjonalne</dt><dd>Podstawowe potrzeby każdego człowieka: więź i bezpieczeństwo, samostanowienie, spontaniczność i zabawa, realne granice; w centrum poczucie własnej wartości.</dd>
<dt>Pragnienie</dt><dd>Konkretny sposób zaspokojenia potrzeby („chcę, żeby zadzwonił”). Jedną potrzebę można zaspokoić na wiele sposobów.</dd>
<dt>Wrażliwe Dziecko</dt><dd>Tryb, w którym czujemy smutek, lęk, samotność, wstyd, bezradność. Potrzebuje pocieszenia i bezpieczeństwa.</dd>
<dt>Rozzłoszczone Dziecko</dt><dd>Tryb złości i poczucia niesprawiedliwości. Potrzebuje wysłuchania i pomocy w wyrażeniu złości.</dd>
<dt>Impulsywne Dziecko</dt><dd>Tryb „chcę teraz”. Potrzebuje życzliwych, stanowczych granic.</dd>
<dt>Szczęśliwe Dziecko</dt><dd>Tryb radości, ciekawości i lekkości, gdy potrzeby są zaspokojone.</dd>
<dt>Krytyk</dt><dd>Wewnętrzny głos, który ocenia, wymaga, zawstydza lub karze. Często brzmi jak ktoś z przeszłości.</dd>
<dt>Tryby radzenia sobie (ochronne)</dt><dd>Sposoby ochrony przed bólem: poddanie się (Uległy), unikanie (Odłączony Obrońca, Odłączony Samokoiciel) i nadkompensacja (Samowywyższający się, Nadkontrolujący Perfekcjonista).</dd>
<dt>Zdrowy Dorosły</dt><dd>Część, która zauważa, rozumie, troszczy się, stawia granice i wybiera działania zgodne z wartościami. Wzmacniamy ją przez całą terapię.</dd>
<dt>Błędne koło trybów</dt><dd>Sekwencja, w której wyzwalacz uruchamia Krytyka i Dziecko, a tryb ochronny daje chwilową ulgę, ale podtrzymuje schemat.</dd>
<dt>Ograniczone ponowne rodzicielstwo</dt><dd>Postawa terapeuty, który w granicach profesjonalnej relacji daje część tego, czego zabrakło w dzieciństwie.</dd>
<dt>Reskrypcja w wyobraźni</dt><dd>Praca z trudnym wspomnieniem, w którym pojawia się ktoś, kto chroni Dziecko i zaspokaja jego potrzebę. Zmienia emocjonalne znaczenie wspomnienia.</dd>
<dt>Praca na krzesłach</dt><dd>Technika, w której różne tryby „siadają” na osobnych krzesłach i rozmawiają ze sobą.</dd>
<dt>Karta przypominająca</dt><dd>Krótki tekst Zdrowego Dorosłego na powracającą sytuację: uznanie emocji, nazwanie schematu, rzeczywistość i wskazówka działania.</dd>
<dt>Okno tolerancji</dt><dd>Zakres pobudzenia, w którym możemy czuć emocje i jednocześnie jasno myśleć.</dd>
<dt>Ugruntowanie</dt><dd>Techniki powrotu do tu i teraz, gdy emocji jest za dużo albo za mało.</dd>
<dt>Eksperyment behawioralny</dt><dd>Zaplanowany test przekonania w praktyce: przewidywanie kontra to, co się naprawdę wydarzyło.</dd>
<dt>Defuzja</dt><dd>Pojęcie z ACT: patrzenie na myśli jak na zdarzenia w głowie, a nie jak na prawdę („Mam myśl, że…”).</dd>
</dl>`}
];
