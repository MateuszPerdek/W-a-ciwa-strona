/* © 2026 Mateusz Perdek, Gabinety CBT Młyńska. Wszelkie prawa zastrzeżone. Kopiowanie i rozpowszechnianie bez pisemnej zgody autora zabronione. */
/* Moja Mapa – ćwiczenia i dzienniki, pogrupowane według etapów terapii.
   Typy pól: text, area, scale (0–10), pct (0–100%), chips (wielokrotny wybór), choice (jeden wybór),
   num (liczba z jednostką), sec (nagłówek kroku).
   Kolory (c): zd – Zdrowy Dorosły, dz – Dziecko, kr – Krytyk, rs – tryby radzenia sobie, em – emocje.
   Opis (opis): cel, kiedy, kroki[], przyklad, wskazowki[]. */

const ETAPY_CW = [
  { id: 1, tytul: "Poznaję siebie", opis: "Początek terapii. Uczysz się zauważać emocje, myśli i potrzeby, zanim zaczniemy je zmieniać." },
  { id: 2, tytul: "Rozpoznaję tryby", opis: "Uczysz się na bieżąco nazywać, która część Ciebie właśnie prowadzi: Krytyk, Dziecko, tryb ochronny czy Zdrowy Dorosły." },
  { id: 3, tytul: "Zmieniam reakcje", opis: "Wzmacniasz Zdrowego Dorosłego: stawiasz granice Krytykowi, opiekujesz się Dzieckiem, sprawdzasz interpretacje." },
  { id: 4, tytul: "Działam po nowemu", opis: "Przenosisz zmiany do codziennego życia: nowe zachowania, potrzeby wyrażane wprost, więcej radości." },
  { id: 5, tytul: "Dla par", opis: "Ćwiczenia do terapii par: cykl trybów, przerwa w kłótni, rozmowa o potrzebach.", dodatkowy: true }
];

/* Stare identyfikatory → nowe (żeby działały wcześniejsze linki i kody) */
const ALIASY = { "abc": "mysli", "emocja-potrzeba": "niechce", "tryby": "tryby-dziecko", "karta-zd": "karta", "stop-dziecko": "stop-act" };

const L = {
  emocje: ["lęk", "strach", "niepokój", "smutek", "żal", "złość", "irytacja", "zazdrość", "wstyd", "poczucie winy", "radość"],
  cialo: ["ściśnięty żołądek", "ucisk w gardle", "ciężar w klatce", "szybkie bicie serca", "napięte ramiona", "zaciśnięta szczęka", "gorąco", "drżenie", "płytki oddech", "ból głowy", "odrętwienie", "nic nie czuję"],
  potrzeby: ["bezpieczne przywiązanie (bezpieczeństwo, stabilność, opieka, akceptacja)", "autonomia, kompetencje i poczucie tożsamości", "swoboda wyrażania potrzeb i emocji", "spontaniczność i zabawa", "realistyczne granice i samokontrola"],
  tryby: ["Wrażliwe Dziecko", "Rozzłoszczone Dziecko", "Impulsywne Dziecko", "Krytyk", "Uległy", "Odłączony Obrońca", "Odłączony Samokoiciel", "Samowywyższający się", "Nadkontrolujący Perfekcjonista", "Zdrowy Dorosły", "Szczęśliwe Dziecko"],
  ochrona: ["Uległy", "Odłączony Obrońca", "Odłączony Samokoiciel", "Samowywyższający się", "Nadkontrolujący Perfekcjonista", "Atakujący / Zastraszający", "inny"],
  dzieci: ["Wrażliwe Dziecko", "Rozzłoszczone Dziecko", "Impulsywne Dziecko", "Nie wiem"]
};

function avg(a) { a = a.filter(v => typeof v === "number"); return a.length ? Math.round(a.reduce((s, v) => s + v, 0) / a.length * 10) / 10 : null; }
function topN(entries, field, n = 3) {
  const c = {};
  entries.forEach(e => { const v = e.data[field]; (Array.isArray(v) ? v : v ? [v] : []).forEach(x => c[x] = (c[x] || 0) + 1); });
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} (${v})`).join(", ");
}
const przedPo = (es, a, b, jedn = "") => `${avg(es.map(e => e.data[a])) ?? "–"}${jedn} → ${avg(es.map(e => e.data[b])) ?? "–"}${jedn}`;

const CWICZENIA = [
/* ═════════════ ETAP 1 · POZNAJĘ SIEBIE ═════════════ */
{ id: "cele", etap: 1, tytul: "Moje cele terapii", krotko: "Arkusz celów: czego chcę, po czym poznam postęp, pierwszy krok i plan „jeśli–to”.", czas: "20–30 min", kiedy: "na początku terapii, najlepiej razem z terapeutą; wracaj do niego co 4–6 tygodni", karta: true,
  opis: {
    cel: "Dobrze nazwane cele nadają terapii kierunek. Badania nad psychoterapią pokazują, że im bardziej pacjent i terapeuta zgadzają się co do celów, tym lepsze są efekty terapii. Pomaga też to, jak cel jest sformułowany: cele „dążeniowe” („chcę…”) wiążą się z większą poprawą niż cele „unikowe” („nie chcę…”). A konkretny plan „jeśli–to” wyraźnie zwiększa szansę, że zamiar zamieni się w działanie. Ten arkusz prowadzi Cię przez wszystkie te kroki: od obszaru trudności, przez cel i potrzebę, która za nim stoi, do pierwszego małego kroku.",
    kiedy: "Na początku terapii. Wypełnij pierwszy cel, a resztę uzupełnimy razem na sesji. Co 4–6 tygodni wróć do arkusza i sprawdź, czy cele są nadal aktualne. Postęp śledzisz w ćwiczeniu „Postęp w celach”.",
    kroki: ["Nazwij obszar trudności: co w Twoim życiu teraz nie działa tak, jak byś chciał(a)?", "Zamień to na cel w formie „chcę…”. Zamiast „nie chcę się tyle bać” napisz, co chcesz robić albo czuć, np. „chcę umawiać się ze znajomymi, mimo że się denerwuję”.", "Zapisz, po czym poznasz, że jesteś bliżej celu: co będziesz robić inaczej i co zauważą inni. To zamienia ogólny cel w coś, co da się sprawdzić.", "Zaznacz, jaką podstawową potrzebę zaspokoi ten cel. Cel, który wyrasta z ważnej potrzeby, łatwiej utrzymać, kiedy robi się trudno.", "Wybierz pierwszy mały krok na najbliższy tydzień. Taki, który na pewno dasz radę zrobić, nawet jeśli będzie trochę niewygodnie.", "Ułóż plan „jeśli–to”: w jakiej sytuacji najpewniej się zawahasz i co wtedy zrobisz.", "Oceń, gdzie jesteś teraz (0–10). To Twój punkt startu, od którego będziesz mierzyć postęp."],
    przyklad: "Obszar: unikam ludzi, wieczory spędzam sam(a) z telefonem. Cel: chcę mieć dwie osoby, z którymi regularnie się widuję. Po czym poznam: raz w tygodniu wychodzę z kimś, sam(a) proponuję spotkanie. Potrzeba: bezpieczne przywiązanie. Pierwszy krok: w tym tygodniu napiszę do Ani z pracy. Jeśli–to: „Jeśli w czwartek po pracy pomyślę, że nikt nie ma dla mnie czasu, to i tak wyślę wiadomość, zanim usiądę na kanapie”. Teraz: 2/10.",
    wskazowki: ["Wystarczą 1–3 cele. Lepiej jeden dobrze opisany niż pięć ogólnych.", "Cel to nie „przestać czuć lęk”. Emocje będą się pojawiać. Cel to raczej robić to, co ważne, także wtedy, gdy się pojawiają.", "Cele mogą się zmieniać w trakcie terapii. To normalne i dobrze o tym rozmawiać na sesji.", "Raz w tygodniu, np. dzień przed sesją, oceń postęp w ćwiczeniu „Postęp w celach”. Wykres zobaczysz na tej karcie."]
  },
  pola: [
    { id: "s_c1", t: "sec", l: "Cel 1", c: "zd" },
    { id: "c1_obszar", t: "area", l: "Obszar trudności: co teraz nie działa tak, jak bym chciał(a)?" },
    { id: "c1_cel", t: "area", l: "Mój cel: czego chcę zamiast tego?", h: "Zacznij od „chcę…”. Pisz o tym, co chcesz robić albo czuć, a nie o tym, czego chcesz uniknąć.", c: "zd" },
    { id: "c1_znak", t: "area", l: "Po czym poznam, że jestem bliżej celu?", h: "Co będę robić inaczej? Co zauważą inni?" },
    { id: "c1_potrzeba", t: "chips", l: "Jaką potrzebę zaspokoi ten cel?", o: L.potrzeby, c: "dz" },
    { id: "c1_wazne", t: "scale", l: "Jak ważny jest dla mnie ten cel?", lo: "mało ważny", hi: "bardzo ważny" },
    { id: "c1_krok", t: "text", l: "Pierwszy mały krok (w najbliższym tygodniu)", c: "zd" },
    { id: "c1_jesli", t: "area", l: "Mój plan „jeśli–to”", h: "„Jeśli [sytuacja, w której się zawaham], to [co zrobię]”.", c: "zd" },
    { id: "c1_teraz", t: "scale", l: "Gdzie jestem teraz? (punkt startu)", lo: "daleko od celu", hi: "cel osiągnięty" },
    { id: "s_c2", t: "sec", l: "Cel 2", c: "zd", zwin: true, h: "Drugi i trzeci cel są opcjonalne. Możesz je dopisać później albo razem z terapeutą." },
    { id: "c2_obszar", t: "area", l: "Obszar trudności: co teraz nie działa tak, jak bym chciał(a)?" },
    { id: "c2_cel", t: "area", l: "Mój cel: czego chcę zamiast tego?", h: "Zacznij od „chcę…”. Pisz o tym, co chcesz robić albo czuć, a nie o tym, czego chcesz uniknąć.", c: "zd" },
    { id: "c2_znak", t: "area", l: "Po czym poznam, że jestem bliżej celu?", h: "Co będę robić inaczej? Co zauważą inni?" },
    { id: "c2_potrzeba", t: "chips", l: "Jaką potrzebę zaspokoi ten cel?", o: L.potrzeby, c: "dz" },
    { id: "c2_wazne", t: "scale", l: "Jak ważny jest dla mnie ten cel?", lo: "mało ważny", hi: "bardzo ważny" },
    { id: "c2_krok", t: "text", l: "Pierwszy mały krok (w najbliższym tygodniu)", c: "zd" },
    { id: "c2_jesli", t: "area", l: "Mój plan „jeśli–to”", h: "„Jeśli [sytuacja, w której się zawaham], to [co zrobię]”.", c: "zd" },
    { id: "c2_teraz", t: "scale", l: "Gdzie jestem teraz? (punkt startu)", lo: "daleko od celu", hi: "cel osiągnięty" },
    { id: "s_c3", t: "sec", l: "Cel 3", c: "zd", zwin: true, h: "Drugi i trzeci cel są opcjonalne. Możesz je dopisać później albo razem z terapeutą." },
    { id: "c3_obszar", t: "area", l: "Obszar trudności: co teraz nie działa tak, jak bym chciał(a)?" },
    { id: "c3_cel", t: "area", l: "Mój cel: czego chcę zamiast tego?", h: "Zacznij od „chcę…”. Pisz o tym, co chcesz robić albo czuć, a nie o tym, czego chcesz uniknąć.", c: "zd" },
    { id: "c3_znak", t: "area", l: "Po czym poznam, że jestem bliżej celu?", h: "Co będę robić inaczej? Co zauważą inni?" },
    { id: "c3_potrzeba", t: "chips", l: "Jaką potrzebę zaspokoi ten cel?", o: L.potrzeby, c: "dz" },
    { id: "c3_wazne", t: "scale", l: "Jak ważny jest dla mnie ten cel?", lo: "mało ważny", hi: "bardzo ważny" },
    { id: "c3_krok", t: "text", l: "Pierwszy mały krok (w najbliższym tygodniu)", c: "zd" },
    { id: "c3_jesli", t: "area", l: "Mój plan „jeśli–to”", h: "„Jeśli [sytuacja, w której się zawaham], to [co zrobię]”.", c: "zd" },
    { id: "c3_teraz", t: "scale", l: "Gdzie jestem teraz? (punkt startu)", lo: "daleko od celu", hi: "cel osiągnięty" }
  ],
  podsumowanie: es => { const e = es[es.length - 1]; return [1, 2, 3].filter(i => e && e.data["c" + i + "_cel"]).map(i => `Cel ${i}: ${e.data["c" + i + "_cel"]} (start: ${e.data["c" + i + "_teraz"] ?? "–"}/10)`); } },

{ id: "cele-postep", etap: 1, tytul: "Postęp w celach", krotko: "Raz w tygodniu: gdzie jestem w każdym z moich celów, co pomogło, co przeszkodziło.", czas: "3 min", kiedy: "raz w tygodniu, najlepiej dzień przed sesją",
  opis: {
    cel: "Regularne sprawdzanie postępu pozwala zobaczyć zmianę, której z dnia na dzień nie widać, i szybko zauważyć, kiedy coś utknęło. Twoje oceny układają się w wykres na karcie „Moje cele terapii”, więc razem z terapeutą możecie zobaczyć, jak zmienia się każdy cel.",
    kiedy: "Raz w tygodniu, najlepiej o stałej porze, np. dzień przed sesją. Wcześniej wypełnij arkusz „Moje cele terapii”: stąd biorą się nazwy celów.",
    kroki: ["Przy każdym celu oceń, gdzie jesteś teraz (0–10). Porównuj się z tym, jak było na początku, a nie z ideałem.", "Zapisz, co w tym tygodniu pomogło: Twoje działania, ludzie, umiejętności.", "Zapisz, co przeszkodziło. Jeśli umiesz, nazwij tryb, który się włączył.", "Wybierz jeden mały krok na następny tydzień."],
    przyklad: "Cel 1 (spotkania ze znajomymi): 4/10, tydzień temu 3/10. Pomogło: plan „jeśli–to”, wysłałem wiadomość, zanim zdążyłem się rozmyślić. Przeszkodziło: w sobotę Krytyk („będziesz się narzucać”), odwołałem spotkanie. Następny krok: zaproponuję Ani spacer w niedzielę.",
    wskazowki: ["Spadki są normalne. Postęp w terapii rzadko idzie w linii prostej.", "Jeśli cel od kilku tygodni stoi w miejscu, to cenna informacja na sesję, a nie porażka."]
  },
  get pola() {
    const cele = (typeof S !== "undefined" ? S.entries : []).filter(e => e.ex === "cele").sort((a, b) => b.when.localeCompare(a.when))[0];
    const out = [];
    [1, 2, 3].forEach(i => { const t = cele && cele.data["c" + i + "_cel"]; if (t) out.push({ id: "p" + i, t: "scale", l: `Cel ${i}: ${t.length > 80 ? t.slice(0, 80) + "…" : t}`, lo: "daleko od celu", hi: "cel osiągnięty", c: "zd" }); });
    if (!out.length) out.push({ id: "brak", t: "info", l: "Najpierw wypełnij arkusz <a href=\"#/cwiczenie/cele\">Moje cele terapii</a>. Tutaj pojawią się wtedy Twoje cele do oceny." });
    return out.concat([
      { id: "pomoglo", t: "area", l: "Co mi w tym tygodniu pomogło?", c: "zd" },
      { id: "przeszkodzilo", t: "area", l: "Co przeszkodziło?", h: "Jeśli umiesz, nazwij tryb, który się włączył.", c: "kr" },
      { id: "krok", t: "text", l: "Mój następny mały krok", c: "zd" }
    ]);
  },
  podsumowanie: es => [1, 2, 3].map(i => { const v = es.map(e => e.data["p" + i]).filter(x => x != null); return v.length ? `Cel ${i}: ${v[0]}/10 → ${v[v.length - 1]}/10 (ocen: ${v.length})` : null; }).filter(Boolean) },

{ id: "bdi", etap: 1, tytul: "Mój wynik BDI-II", krotko: "Zapisuj łączny wynik kwestionariusza BDI-II. Od drugiego wyniku zobaczysz wykres zmian.", czas: "1 min", kiedy: "po każdym wypełnieniu BDI-II, gdy znasz swój wynik",
  opis: {
    cel: "BDI-II to kwestionariusz, który pomaga śledzić nasilenie objawów obniżonego nastroju. Jeden wynik niewiele mówi, ale kilka wyników w czasie pokazuje kierunek zmian. Twoje wyniki układają się w wykres, który możecie razem z terapeutą oglądać na sesji.",
    kiedy: "Za każdym razem, gdy wypełnisz BDI-II i poznasz swój wynik, na przykład po omówieniu go na sesji.",
    kroki: ["Dotknij „+ Nowy wpis”.", "Ustaw datę wypełnienia kwestionariusza.", "Wpisz łączny wynik (liczba od 0 do 63).", "Jeśli chcesz, dopisz krótką uwagę, np. co działo się w tym tygodniu.", "Od drugiego wyniku na stronie tego ćwiczenia i na ekranie Start pojawi się wykres."],
    przyklad: "12 grudnia: 24 pkt. Uwaga: trudny tydzień w pracy, mało snu.",
    wskazowki: ["Im niższy wynik, tym mniej objawów. Zmiany w górę i w dół są normalne, liczy się ogólny kierunek.", "Wynik nie jest diagnozą. To punkt wyjścia do rozmowy na sesji.", "Jeśli czujesz się bardzo źle albo myślisz o zrobieniu sobie krzywdy, nie czekaj na sesję: zadzwoń pod 800 70 2222 (Centrum Wsparcia, całodobowo i bezpłatnie), a w nagłej sytuacji pod 112."]
  },
  pola: [
    { id: "wynik", t: "num", l: "Łączny wynik BDI-II", h: "Liczba od 0 do 63.", jedn: "pkt", max: 63, c: "zd" },
    { id: "uwagi", t: "area", l: "Uwagi (opcjonalnie)", h: "Np. co działo się w ostatnim czasie." }
  ],
  podsumowanie: es => { const v = es.map(e => e.data.wynik).filter(x => x != null); return v.length ? [`Wyniki BDI-II: ${v.join(" → ")} pkt`] : []; } },

{ id: "mysli", etap: 1, tytul: "Dziennik myśli automatycznych", krotko: "Klasyczny zapis ABC: zdarzenie, myśli, konsekwencje, a na końcu odpowiedź Zdrowego Dorosłego.", czas: "10 min", kiedy: "po sytuacji, która wywołała silną emocję, najlepiej tego samego dnia",
  opis: {
    cel: "Myśli pojawiają się automatycznie i brzmią jak prawda. Dziennik pozwala je złapać, zobaczyć, jak wpływają na emocje i zachowanie, i sprawdzić, czy da się spojrzeć na sytuację inaczej. A to zdarzenie aktywujące, B to myśli i przekonania, C to konsekwencje: emocje, ciało, zachowanie.",
    kiedy: "Gdy nastrój nagle się zmieni albo emocja przekroczy 5/10. Najlepiej tego samego dnia, wieczorem, gdy emocje już opadną. Wystarczą 3–4 wpisy w tygodniu.",
    kroki: [
      "A: opisz sytuację jak kamera, same fakty, bez ocen: gdzie, kiedy, kto, co się stało.",
      "B: zapisz myśli dosłownie, tak jak brzmiały w głowie („Znowu zawaliłem”, a nie „pomyślałem, że coś poszło źle”). Oceń, na ile w nie wierzysz (0–100%).",
      "C: zaznacz emocje i ich siłę (0–10), odczucia w ciele i to, co zrobiłeś(-aś) albo miałeś(-aś) ochotę zrobić.",
      "Zdrowy Dorosły (opcjonalnie, rozwiń tę część): zbierz fakty za myślą i przeciw niej. Zapytaj: co powiedziałby mądry, życzliwy przyjaciel? Jakiej potrzeby to dotyczyło? Co zrobię teraz?", "Po ćwiczeniu oceń jeszcze raz wiarę w pierwszą myśl i siłę emocji."
    ],
    przyklad: "A: koleżanka nie odpowiedziała na powitanie. B: „Jest na mnie zła, coś zrobiłem nie tak” (80%). C: lęk 6/10, ścisk w żołądku, unikam jej cały dzień. Zdrowy Dorosły: „Mogła mnie nie zauważyć. Nie mam dowodów, że chodzi o mnie. Zapytam, jak się czuje”. Po: wiara 30%, lęk 3/10.",
    wskazowki: ["Część Zdrowego Dorosłego jest opcjonalna i domyślnie zwinięta. Jeśli nie umiesz znaleźć innej myśli, zostaw ją pustą. Dokończymy ją razem na sesji.", "Nie chodzi o „pozytywne myślenie”, tylko o realistyczne: takie, które bierze pod uwagę wszystkie fakty."]
  },
  pola: [
    { id: "sA", t: "sec", l: "A – Zdarzenie aktywujące" },
    { id: "a", t: "area", l: "Co się wydarzyło?", h: "Gdzie, kiedy, z kim? Same fakty, jak z kamery." },
    { id: "sB", t: "sec", l: "B – Myśli i przekonania" },
    { id: "b", t: "area", l: "Co sobie pomyślałem(-am)?", h: "Zapisz dosłownie, tak jak brzmiało w głowie." },
    { id: "b_wiara", t: "pct", l: "Na ile w to wierzę?" },
    { id: "sC", t: "sec", l: "C – Konsekwencje" },
    { id: "c_emocje", t: "chips", l: "Emocje", o: L.emocje },
    { id: "c_sila", t: "scale", l: "Siła emocji", lo: "słaba", hi: "najsilniejsza" },
    { id: "c_cialo", t: "chips", l: "Ciało", o: L.cialo, inne: true },
    { id: "c_zach", t: "area", l: "Co zrobiłem(-am) albo miałem(-am) ochotę zrobić?" },
    { id: "sZD", t: "sec", l: "Odpowiedź Zdrowego Dorosłego", c: "zd", zwin: true, h: "Tę część możesz pominąć albo uzupełnić później, np. razem z terapeutą na sesji." },
    { id: "zd_fakty", t: "area", l: "Co mówią fakty?", h: "Co przemawia za moją myślą, a co przeciw niej?", c: "zd" },
    { id: "zd_mysl", t: "area", l: "Co powiedziałby Zdrowy Dorosły?", h: "Życzliwie i realistycznie, jak mądry przyjaciel", c: "zd" },
    { id: "zd_potrzeba", t: "chips", l: "Czego potrzebowałem(-am)?", o: L.potrzeby, c: "zd" },
    { id: "zd_dzialanie", t: "area", l: "Co zrobię teraz lub następnym razem?", c: "zd" },
    { id: "sPo", t: "sec", l: "Po ćwiczeniu" },
    { id: "b_wiara_po", t: "pct", l: "Na ile teraz wierzę w pierwszą myśl?" },
    { id: "c_sila_po", t: "scale", l: "Siła emocji teraz", lo: "słaba", hi: "najsilniejsza" }
  ],
  podsumowanie: es => [`Wiara w pierwszą myśl: ${przedPo(es, "b_wiara", "b_wiara_po", "%")}`, `Siła emocji: ${przedPo(es, "c_sila", "c_sila_po")}`, `Najczęstsze emocje: ${topN(es, "c_emocje") || "–"}`, `Najczęstsze potrzeby: ${topN(es, "zd_potrzeba") || "–"}`] },

{ id: "pauza", etap: 1, tytul: "Pauza: emocja i potrzeba", krotko: "Minuta, żeby sprawdzić, co czuję, gdzie to czuję i czego potrzebuję.", czas: "1 min", kiedy: "3 razy dziennie: rano, po południu, wieczorem",
  opis: {
    cel: "Wiele osób zauważa emocje dopiero wtedy, gdy są bardzo silne. Krótkie, regularne pauzy uczą odczytywać sygnały wcześniej, gdy jeszcze łatwo o nie zadbać.",
    kiedy: "Trzy razy dziennie o stałych porach. Ustaw sobie przypomnienia w telefonie.",
    kroki: ["Zatrzymaj się. Weź jeden spokojny oddech, z wydechem dłuższym niż wdech.", "Zaznacz, co teraz czujesz i jak silnie.", "Sprawdź ciało: gdzie jest napięcie, ciężar, ciepło?", "Zapytaj: czego teraz potrzebuję?", "Wpisz jeden mały krok, który choć trochę zaspokoi tę potrzebę, i zrób go, jeśli się da."],
    przyklad: "14:00 · irytacja 5/10 · napięte ramiona · potrzeba: autonomia (chcę sam(a) zdecydować o tempie pracy) · krok: mówię, że odpowiem na maila po przerwie, i robię 10 minut przerwy.",
    wskazowki: ["Nie ma złych odpowiedzi. „Nie wiem, co czuję” to też ważna informacja.", "Gdy nazwa emocji nie przychodzi, zacznij od ciała."]
  },
  pola: [
    { id: "emocje", t: "chips", l: "Co teraz czuję?", o: L.emocje },
    { id: "sila", t: "scale", l: "Jak silnie?", lo: "wcale", hi: "bardzo" },
    { id: "napiecie", t: "scale", l: "Napięcie w ciele", lo: "rozluźnienie", hi: "bardzo silne" },
    { id: "cialo", t: "chips", l: "Gdzie to czuję w ciele?", o: L.cialo, inne: true },
    { id: "potrzeba", t: "chips", l: "Czego teraz potrzebuję?", o: L.potrzeby },
    { id: "krok", t: "text", l: "Jeden mały krok dla tej potrzeby", h: "np. szklanka wody, wiadomość do przyjaciela" }
  ],
  podsumowanie: es => [`Średnia siła emocji: ${avg(es.map(e => e.data.sila)) ?? "–"}/10, napięcie: ${avg(es.map(e => e.data.napiecie)) ?? "–"}/10`, `Najczęstsze emocje: ${topN(es, "emocje") || "–"}`, `Najczęstsze potrzeby: ${topN(es, "potrzeba") || "–"}`] },

{ id: "potrzeby-tydzien", etap: 1, tytul: "Tygodniowe koło potrzeb", krotko: "Raz w tygodniu: na ile zadbałem(-am) o każdą z pięciu podstawowych potrzeb.", czas: "5 min", kiedy: "raz w tygodniu, np. w niedzielę wieczorem",
  opis: {
    cel: "Pokazuje, które potrzeby w Twoim życiu są zaspokajane, a które czekają. Po kilku tygodniach widać wyraźny wzór, z którym możemy pracować.",
    kiedy: "Raz w tygodniu, najlepiej o stałej porze.",
    kroki: ["Przypomnij sobie miniony tydzień.", "Oceń każdą z pięciu podstawowych potrzeb od 0 (wcale nie była zaspokojona) do 10 (w pełni).", "Wybierz potrzebę z najniższą oceną.", "Zaplanuj jeden mały, konkretny krok na kolejny tydzień: co, kiedy, gdzie."],
    przyklad: "Przywiązanie 3, autonomia 6, wyrażanie 4, zabawa 2, granice 7. Krok: w sobotę spacer z przyjacielem i godzina na rysowanie, bez telefonu.",
    wskazowki: ["Opis grup potrzeb znajdziesz w lekcji „Twoje potrzeby emocjonalne”."]
  },
  pola: [
    { id: "wiez", t: "scale", l: "Bezpieczne przywiązanie (bezpieczeństwo, stabilność, opieka, akceptacja)", lo: "wcale", hi: "w pełni" },
    { id: "autonomia", t: "scale", l: "Autonomia, kompetencje i poczucie tożsamości", lo: "wcale", hi: "w pełni" },
    { id: "wyrazanie", t: "scale", l: "Swoboda wyrażania potrzeb i emocji", lo: "wcale", hi: "w pełni" },
    { id: "zabawa", t: "scale", l: "Spontaniczność i zabawa", lo: "wcale", hi: "w pełni" },
    { id: "granice", t: "scale", l: "Realistyczne granice i samokontrola", lo: "wcale", hi: "w pełni" },
    { id: "krok", t: "area", l: "Mój mały krok na następny tydzień", c: "zd" }
  ],
  podsumowanie: es => [`Średnio – przywiązanie: ${avg(es.map(e => e.data.wiez)) ?? "–"}, autonomia: ${avg(es.map(e => e.data.autonomia)) ?? "–"}, wyrażanie: ${avg(es.map(e => e.data.wyrazanie)) ?? "–"}, zabawa: ${avg(es.map(e => e.data.zabawa)) ?? "–"}, granice: ${avg(es.map(e => e.data.granice)) ?? "–"}`] },

{ id: "historia", etap: 1, tytul: "Moja historia potrzeb", krotko: "Jednorazowa refleksja: co z moich potrzeb było zaspokajane w dzieciństwie, a czego brakowało.", czas: "20–30 min", kiedy: "raz, na początku terapii (możesz wracać i uzupełniać)", karta: true,
  opis: {
    cel: "Schematy powstają tam, gdzie potrzeby dziecka zbyt często zostawały bez odpowiedzi. To ćwiczenie pomaga połączyć dzisiejsze trudności z ich źródłem. Nie chodzi o szukanie winnych, tylko o zrozumienie.",
    kiedy: "W spokojnej chwili, gdy masz czas i poczucie bezpieczeństwa. Możesz rozłożyć je na kilka dni.",
    kroki: ["Przy każdej z pięciu podstawowych potrzeb przypomnij sobie dzieciństwo i młodość (do ok. 18 lat).", "Zapisz krótko: co było dobre, a czego brakowało. Wystarczą hasła.", "Na końcu zapisz, jakie wnioski o sobie i o świecie wyciągnąłeś(-ęłaś)."],
    przyklad: "Bezpieczne przywiązanie: „Mama była ciepła, ale często chora. Tata rzadko był w domu”. Wniosek: „Nie mogę liczyć, że ktoś przy mnie będzie. Muszę radzić sobie sam”.",
    wskazowki: ["Jeśli wspomnienia są bardzo trudne, zatrzymaj się. Zajmiemy się nimi razem na sesji.", "Po ćwiczeniu zrób coś kojącego: spacer, ciepły napój, rozmowa z bliską osobą."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Tytuł", h: "np. „Moja historia – wersja 1”" },
    { id: "wiez", t: "area", l: "Bezpieczne przywiązanie (bezpieczeństwo, stabilność, opieka, akceptacja)", h: "Czy ktoś był blisko, pocieszał, był przewidywalny? Czy czułem(-am) się kochany(-a) bez warunków?", c: "dz" },
    { id: "autonomia", t: "area", l: "Autonomia, kompetencje i poczucie tożsamości", h: "Czy mogłem(-am) mieć własne zdanie, próbować, decydować?", c: "dz" },
    { id: "wyrazanie", t: "area", l: "Swoboda wyrażania potrzeb i emocji", h: "Czy mogłem(-am) mówić, czego chcę i co czuję, także złość i smutek?", c: "dz" },
    { id: "zabawa", t: "area", l: "Spontaniczność i zabawa", h: "Czy było miejsce na radość, wygłupy, beztroskę?", c: "dz" },
    { id: "granice", t: "area", l: "Realistyczne granice i samokontrola", h: "Czy zasady były jasne i rozsądne? Za surowe? Ich brak?", c: "dz" },
    { id: "wnioski", t: "area", l: "Jakie wnioski o sobie i o świecie wyciągnąłem(-am)?", c: "kr" }
  ] },

{ id: "czas", etap: 1, tytul: "Czas dla siebie", krotko: "Ile czasu w ciągu dnia było naprawdę dla mnie i jak go spędziłem(-am).", czas: "3 min", kiedy: "codziennie wieczorem, przez tydzień",
  opis: {
    cel: "Pokazuje, ile w Twoim dniu jest czasu na odpoczynek, przyjemność i relacje, i jak ten czas na Ciebie działa.",
    kiedy: "Codziennie wieczorem przez tydzień. Każda aktywność to osobny wpis.",
    kroki: ["Zapisz aktywność, w której nie zajmowałeś(-aś) się obowiązkami zawodowymi ani pracą „na zapas”.", "Zaznacz jej rodzaj.", "Wpisz przybliżony czas w minutach.", "Oceń przyjemność i to, na ile odpocząłeś(-aś)."],
    przyklad: "Spacer z psem w parku · ruch, natura · 40 min · przyjemność 7/10 · odpoczynek 6/10.",
    wskazowki: ["Raport sam zsumuje czas z całego tygodnia i policzy średnią na dzień.", "Liczy się też „nic nierobienie”: to ważna forma odpoczynku."]
  },
  pola: [
    { id: "co", t: "area", l: "Co robiłem(-am)?" },
    { id: "rodzaj", t: "chips", l: "Rodzaj", o: ["odpoczynek", "ruch", "hobby", "spotkanie z ludźmi", "natura", "kultura", "dom i rodzina", "nic nierobienie"], inne: true },
    { id: "minuty", t: "num", l: "Ile czasu?", jedn: "min" },
    { id: "przyjemnosc", t: "scale", l: "Przyjemność", lo: "żadna", hi: "ogromna" },
    { id: "odpoczynek", t: "scale", l: "Na ile odpocząłem(-am)?", lo: "wcale", hi: "w pełni" }
  ],
  podsumowanie: es => { const sum = es.reduce((s, e) => s + (Number(e.data.minuty) || 0), 0); const dni = new Set(es.map(e => e.when.slice(0, 10))).size || 1; return [`Łącznie: ${Math.floor(sum / 60)} h ${sum % 60} min w ${dni} dniach (średnio ${Math.round(sum / dni)} min dziennie)`, `Średnia przyjemność: ${avg(es.map(e => e.data.przyjemnosc)) ?? "–"}/10, odpoczynek: ${avg(es.map(e => e.data.odpoczynek)) ?? "–"}/10`]; } },

{ id: "kontakty", etap: 1, tytul: "Kontakty z ludźmi", krotko: "Każdy kontakt z drugą osobą i jego bliskość w skali 0–10.", czas: "2 min", kiedy: "po kontakcie albo wieczorem, przez tydzień",
  opis: {
    cel: "Pomaga zobaczyć, ile kontaktów masz, jak bliskie są i jak na Ciebie działają. To punkt wyjścia do planowania zmian w relacjach.",
    kiedy: "Po każdym kontakcie albo zbiorczo wieczorem. Jeden kontakt to jeden wpis.",
    kroki: ["Zapisz, z kim był kontakt i w jakiej formie.", "Zaznacz, kto wyszedł z inicjatywą.", "Oceń bliskość: 0–2 wymiana grzecznościowa, 3–4 rozmowa o sprawach bieżących, 5–6 coś opowiedziałem(-am) o sobie, 7–8 rozmowa o tym, co czuję i co jest ważne, 9–10 bardzo bliski, otwarty kontakt.", "Oceń samopoczucie przed i po."],
    przyklad: "Sąsiad · krótka wymiana · on zagadnął · 5 min · bliskość 2 · samopoczucie 4 → 5.",
    wskazowki: ["Liczą się też krótkie kontakty i wiadomości."]
  },
  pola: [
    { id: "kto", t: "text", l: "Z kim?", h: "imię albo rola, np. sąsiad, kolega" },
    { id: "forma", t: "choice", l: "Forma kontaktu", o: ["spotkanie na żywo", "rozmowa telefoniczna", "wideo", "wiadomości", "krótka wymiana"] },
    { id: "inicjatywa", t: "choice", l: "Kto wyszedł z inicjatywą?", o: ["ja", "druga osoba", "wspólnie / przypadkiem"] },
    { id: "minuty", t: "num", l: "Ile trwał?", jedn: "min" },
    { id: "bliskosc", t: "scale", l: "Bliskość kontaktu", lo: "powierzchowny", hi: "bardzo bliski" },
    { id: "przed", t: "scale", l: "Samopoczucie przed", lo: "bardzo złe", hi: "bardzo dobre" },
    { id: "po", t: "scale", l: "Samopoczucie po", lo: "bardzo złe", hi: "bardzo dobre" },
    { id: "uwagi", t: "area", l: "Co zauważyłem(-am)?" }
  ],
  podsumowanie: es => { const sum = es.reduce((s, e) => s + (Number(e.data.minuty) || 0), 0); return [`Kontakty: ${es.length} (z mojej inicjatywy: ${es.filter(e => e.data.inicjatywa === "ja").length}), łączny czas: ${sum} min`, `Średnia bliskość: ${avg(es.map(e => e.data.bliskosc)) ?? "–"}/10`, `Samopoczucie: ${przedPo(es, "przed", "po")}`]; } },

/* ═════════════ ETAP 2 · ROZPOZNAJĘ TRYBY ═════════════ */
{ id: "tryby-krytyk", etap: 2, tytul: "Dziennik trybów: Krytyk", krotko: "Łapanie głosu Krytyka: co mówi, skąd go znam, jak na mnie działa.", czas: "5 min", kiedy: "za każdym razem, gdy usłyszysz w głowie surowy, oceniający głos",
  opis: {
    cel: "Krytyk to wewnętrzny głos, który ocenia, wymaga, zawstydza albo karze. Często brzmi jak ktoś z przeszłości. Zanim nauczysz się stawiać mu granice, trzeba go dobrze poznać: kiedy się odzywa, jakich słów używa i co robi z Twoim samopoczuciem. Samo nazwanie „to mówi Krytyk, nie ja” daje pierwszy dystans.",
    kiedy: "Codziennie, gdy usłyszysz zdania typu „musisz”, „powinieneś”, „znowu zawaliłeś”, „jesteś beznadziejny”, „nie zasługujesz”. Na początek wystarczy 1–2 wpisy dziennie.",
    kroki: ["Zapisz sytuację, w której odezwał się Krytyk.", "Zapisz jego słowa dosłownie, w drugiej osobie, tak jak mówi do Ciebie („Jesteś…”, „Znowu…”).", "Oceń, jak bardzo mu wierzysz i jak głośny był.", "Zaznacz, czy bardziej wymagał (pchał do działania), czy karał (zawstydzał, poniżał).", "Zapytaj: czyim głosem to brzmi? Skąd znam te słowa?", "Sprawdź, co Krytyk zrobił z Tobą: jakie emocje wywołał i co potem zrobiłeś(-aś).", "Na koniec zapisz jedno zdanie, które Zdrowy Dorosły mógłby mu odpowiedzieć. Jeśli nic nie przychodzi, zostaw puste."],
    przyklad: "Sytuacja: drobny błąd w mailu do klienta. Krytyk: „Jesteś niedbały. Wszyscy zobaczą, że się nie nadajesz” (wiara 70%). Karał. Brzmi jak ojciec przy odrabianiu lekcji. Wstyd 7/10, sprawdzałem maila jeszcze pięć razy. Zdrowy Dorosły: „Literówka to nie dowód, że się nie nadaję”.",
    wskazowki: ["Krytyk często udaje Twój własny głos albo „zdrowy rozsądek”. Rozpoznasz go po surowym tonie i po tym, że nigdy nie mówi „wystarczy”.", "Zdrowe standardy oceniają zachowanie („popełniłem błąd”), Krytyk atakuje osobę („jestem beznadziejny”).", "Krytyk może zrobić się głośniejszy, gdy zaczniesz go obserwować. To normalne."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Sytuacja", h: "Co się działo, zanim odezwał się Krytyk?" },
    { id: "slowa", t: "area", l: "Słowa Krytyka (dosłownie)", h: "„Jesteś…”, „Znowu…”, „Musisz…”", c: "kr" },
    { id: "rodzaj", t: "choice", l: "Krytyk bardziej…", o: ["wymagał (pchał, poganiał)", "karał (zawstydzał, poniżał)", "jedno i drugie"], c: "kr" },
    { id: "wiara", t: "pct", l: "Na ile mu wierzę?" },
    { id: "glosnosc", t: "scale", l: "Jak głośny był?", lo: "szept", hi: "krzyk" },
    { id: "skad", t: "area", l: "Czyim głosem to brzmi? Skąd znam te słowa?" },
    { id: "emocje", t: "chips", l: "Co poczułem(-am)?", o: L.emocje },
    { id: "zachowanie", t: "area", l: "Co potem zrobiłem(-am)?" },
    { id: "zd", t: "area", l: "Co mógłby odpowiedzieć Krytykowi Zdrowy Dorosły?", c: "zd" }
  ],
  podsumowanie: es => [`Średnia wiara w Krytyka: ${avg(es.map(e => e.data.wiara)) ?? "–"}%, głośność: ${avg(es.map(e => e.data.glosnosc)) ?? "–"}/10`, `Rodzaj: ${topN(es, "rodzaj") || "–"}`, `Emocje po Krytyku: ${topN(es, "emocje") || "–"}`] },

{ id: "tryby-dziecko", etap: 2, tytul: "Dziennik trybów: Dziecko", krotko: "Kiedy odzywa się Wrażliwe, Rozzłoszczone lub Impulsywne Dziecko i czego potrzebuje.", czas: "5 min", kiedy: "po sytuacji, w której poczułeś(-aś) się nagle młodszy(-a), mniejszy(-a), bezradny(-a) albo bardzo zły(-a)",
  opis: {
    cel: "Tryby dziecięce to części Ciebie, które czują jak dziecko: mocno, całym ciałem i „tu i teraz”. Niosą dawne emocje i potrzeby. Wrażliwe Dziecko czuje smutek, lęk, samotność, wstyd. Rozzłoszczone Dziecko czuje złość i poczucie niesprawiedliwości. Impulsywne Dziecko chce „teraz” i nie znosi czekania. Celem dziennika jest zauważyć, kiedy się odzywają, i nauczyć się pytać: czego to Dziecko potrzebuje?",
    kiedy: "Gdy emocja jest wyraźnie silniejsza, niż wymaga sytuacja, albo masz poczucie „znowu to samo”. 3–5 wpisów w tygodniu.",
    kroki: ["Opisz sytuację: same fakty.", "Zaznacz emocje i ich siłę oraz odczucia w ciele.", "Zapytaj siebie: „Ile mam teraz lat?”. Wpisz pierwszą odpowiedź, która przyjdzie.", "Wybierz, które Dziecko się odezwało.", "Zapytaj Dziecko: „Czego teraz potrzebujesz?”. Zaznacz potrzebę.", "Zastanów się, co było uzasadnione w Twojej reakcji, a co „pochodziło z przeszłości”.", "Zapisz, co Zdrowy Dorosły powiedział albo zrobił (lub mógłby zrobić) dla tego Dziecka."],
    przyklad: "Partner wrócił później i nie napisał. Lęk 8/10, ścisk w gardle. Czuję się jak 8-latek. Wrażliwe Dziecko. Potrzeba: bezpieczne przywiązanie (pewność, że więź jest bezpieczna). Uzasadnione: chciałem wiedzieć, że wszystko w porządku. Z przeszłości: przekonanie, że mnie zostawi. Zdrowy Dorosły: „Boisz się, rozumiem. Jestem przy tobie. Zapytamy go spokojnie”.",
    wskazowki: ["Sama emocja nie przesądza o trybie. Smutek po stracie to często zdrowa reakcja dorosłego. O Dziecku świadczy siła, sztywność i poczucie bycia młodszym.", "Gdy emocja jest bardzo silna (8–10), najpierw zadbaj o uspokojenie, wpis zrób później."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Sytuacja" },
    { id: "emocje", t: "chips", l: "Emocje", o: L.emocje },
    { id: "sila", t: "scale", l: "Siła emocji", lo: "słaba", hi: "najsilniejsza" },
    { id: "cialo", t: "chips", l: "Ciało", o: L.cialo, inne: true },
    { id: "lata", t: "text", l: "Ile mam teraz lat?", h: "Pierwsza odpowiedź, która przyjdzie" },
    { id: "dziecko", t: "choice", l: "Które Dziecko się odezwało?", o: L.dzieci, c: "dz" },
    { id: "potrzeba", t: "chips", l: "Czego potrzebuje?", o: L.potrzeby, c: "dz" },
    { id: "uzasadnione", t: "area", l: "Co w mojej reakcji było uzasadnione, a co z przeszłości?" },
    { id: "zd", t: "area", l: "Co Zdrowy Dorosły powiedział lub zrobił dla Dziecka?", c: "zd" }
  ],
  podsumowanie: es => [`Najczęściej: ${topN(es, "dziecko") || "–"}`, `Średnia siła emocji: ${avg(es.map(e => e.data.sila)) ?? "–"}/10`, `Najczęstsze potrzeby: ${topN(es, "potrzeba") || "–"}`] },

{ id: "tryby-ochrona", etap: 2, tytul: "Dziennik trybów: tryby ochronne", krotko: "Kiedy się wycofuję, odcinam, dostosowuję albo kontroluję, i przed czym to mnie chroni.", czas: "5 min", kiedy: "po sytuacji, w której zareagowałeś(-aś) „po staremu”: odcięciem, ucieczką, uległością, kontrolą",
  opis: {
    cel: "Tryby ochronne (radzenia sobie) chronią przed bólem Wrażliwego Dziecka i atakami Krytyka. Kiedyś były potrzebne, dziś często kosztują: odcinają od emocji, bliskości i tego, czego naprawdę potrzebujesz. Dziennik pomaga zobaczyć, kiedy się włączają, przed czym chronią i ile Cię to kosztuje.",
    kiedy: "2–4 wpisy w tygodniu, gdy zauważysz, że coś Cię „wyłączyło”, że powiedziałeś(-aś) „tak”, myśląc „nie”, albo że uciekłeś(-aś) w telefon, jedzenie, pracę czy perfekcjonizm.",
    kroki: ["Opisz sytuację.", "Zaznacz, który tryb ochronny się włączył i co konkretnie robiłeś(-aś).", "Zapytaj: przed czym ten tryb mnie chronił: przed jakim uczuciem, jakimi myślami? Co by było, gdyby się nie włączył?", "Zapisz zysk (co dał na krótko) i koszt (co straciłem(-am) na dłużej).", "Zapisz, czego naprawdę potrzebowałeś(-aś) i jak Zdrowy Dorosły mógłby o to zadbać inaczej."],
    przyklad: "Kłótnia z siostrą przez telefon. Odłączony Samokoiciel: dwie godziny seriali i słodycze. Chronił przed smutkiem i myślą „nikt mnie nie chce”. Zysk: ulga, nie myślałam o tym. Koszt: wieczór stracony, rano znowu przykro, nic się nie wyjaśniło. Potrzeba: bezpieczne przywiązanie (opieka, akceptacja). Zdrowy Dorosły: napisałabym do przyjaciółki i dała sobie 15 minut na płacz.",
    wskazowki: ["Doceniaj te tryby: kiedyś pomagały przetrwać. Nie walczymy z nimi, tylko szukamy zdrowszych sposobów.", "Pytanie pomocnicze: „Przed czym ten tryb mnie teraz chroni?”."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Sytuacja" },
    { id: "tryb", t: "chips", l: "Który tryb ochronny się włączył?", o: L.ochrona, inne: true, c: "rs" },
    { id: "co", t: "area", l: "Co konkretnie robiłem(-am)?", c: "rs" },
    { id: "przed", t: "area", l: "Przed czym mnie chronił? (przed jakim uczuciem, jakimi myślami)", h: "Co by było, gdyby się nie włączył?", c: "dz" },
    { id: "zysk", t: "area", l: "Zysk na krótko" },
    { id: "koszt", t: "area", l: "Koszt na dłużej" },
    { id: "potrzeba", t: "chips", l: "Czego naprawdę potrzebowałem(-am)?", o: L.potrzeby },
    { id: "zd", t: "area", l: "Jak Zdrowy Dorosły mógłby zadbać o to inaczej?", c: "zd" }
  ],
  podsumowanie: es => [`Najczęstsze tryby ochronne: ${topN(es, "tryb") || "–"}`, `Potrzeby pod spodem: ${topN(es, "potrzeba") || "–"}`] },

{ id: "tryby-zd", etap: 2, tytul: "Dziennik trybów: Zdrowy Dorosły", krotko: "Codzienne chwile, w których zachowałem(-am) się jak Zdrowy Dorosły.", czas: "3 min", kiedy: "codziennie wieczorem",
  opis: {
    cel: "Zdrowy Dorosły jest w każdym z nas: zauważa, co się dzieje, rozumie emocje i potrzeby, troszczy się o Dziecko, stawia granice Krytykowi i wybiera działania zgodne z wartościami. Często działa po cichu i go nie zauważamy. Ten dziennik uczy go dostrzegać, a to, co zauważamy, rośnie.",
    kiedy: "Codziennie wieczorem. Wystarczy jedna sytuacja, nawet bardzo mała.",
    kroki: ["Przypomnij sobie dzień i znajdź jedną chwilę, w której choć trochę zachowałeś(-aś) się jak Zdrowy Dorosły.", "Opisz ją: co się działo i co zrobiłeś(-aś).", "Zaznacz, co dokładnie zrobił Zdrowy Dorosły (zauważył, zatroszczył się, postawił granicę…).", "Zapisz, jak się potem czułeś(-aś).", "Oceń, jak silny był dziś Twój Zdrowy Dorosły."],
    przyklad: "Szef skrytykował raport. Zamiast przepraszać i siedzieć do nocy, zapytałem, co konkretnie poprawić, i poprawiłem jutro rano. Zdrowy Dorosły: zauważył Krytyka, postawił granicę pracy. Potem: spokój, trochę dumy. Siła: 6/10.",
    wskazowki: ["Liczą się drobiazgi: wypiłem wodę, gdy byłem zmęczony; powiedziałam „nie” jednej prośbie.", "Jeśli nic nie przychodzi do głowy, zapytaj: co dziś zrobiłbym gorzej pół roku temu?"]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Sytuacja i co zrobiłem(-am)" },
    { id: "co", t: "chips", l: "Co zrobił Zdrowy Dorosły?", o: ["zauważył tryb", "zrozumiał emocję", "zadbał o potrzebę", "pocieszył Dziecko", "postawił granicę Krytykowi", "powstrzymał tryb ochronny", "wyraził potrzebę wprost", "zadbał o odpoczynek / przyjemność", "działał zgodnie z wartościami"], inne: true, c: "zd" },
    { id: "potem", t: "area", l: "Jak się potem czułem(-am)?" },
    { id: "sila", t: "scale", l: "Jak silny był dziś mój Zdrowy Dorosły?", lo: "prawie go nie było", hi: "prowadził cały dzień", c: "zd" }
  ],
  podsumowanie: es => [`Średnia siła Zdrowego Dorosłego: ${avg(es.map(e => e.data.sila)) ?? "–"}/10`, `Najczęściej: ${topN(es, "co", 4) || "–"}`] },

{ id: "niechce", etap: 2, tytul: "Od „nie chcę” do „chcę”", krotko: "Od emocji, przez „nie chcę” i „chcę”, do potrzeby, która za nimi stoi.", czas: "5 min", kiedy: "gdy pojawi się emocja zbyt silna, nieadekwatna do sytuacji albo taka, która długo nie mija",
  opis: {
    cel: "Każda emocja jest nam potrzebna. Z natury jest przystosowawcza: mówi nam coś ważnego o sytuacji, w której jesteśmy. Bywa jednak, że emocja jest nieadekwatna do sytuacji, bardzo silna albo trwa długo. To również jest informacja: mówi nam, że w tej sytuacji jakaś głęboka, podstawowa potrzeba nie została zaspokojona. Ćwiczenie pomaga tę informację odczytać: najpierw czego nie chcesz, potem czego chcesz zamiast tego, a na końcu jaka potrzeba za tym stoi.",
    kiedy: "Odnoś się do konkretnych wydarzeń z dziś lub z ostatnich dni, a nie do ogólnego niezadowolenia z życia. 3–4 wpisy w tygodniu.",
    kroki: ["Opisz krótko, co się wydarzyło. Same fakty, tak jak nagrałaby je kamera.", "Nazwij, co czujesz. Wybierz jedną lub kilka emocji podstawowych.", "Sprawdź, czyj to głos. Często odzywa się kilka trybów naraz, więc możesz zaznaczyć dwa lub trzy.", "Zapytaj: co mówi mi ta emocja? Najpierw zapisz, czego w tej sytuacji nie chcesz. To głos Rozzłoszczonego Dziecka, które sprzeciwia się temu, co je rani.", "Potem przeformułuj to na „chcę”: co chciałbyś(-abyś) zamiast tego? To głos Wrażliwego Dziecka, które mówi, czego mu brakuje. Zapisz to konkretnie, jako coś, co może się wydarzyć.", "Wybierz, która z podstawowych potrzeb nie została zaspokojona."],
    przyklad: "Tata skrytykował moją decyzję o zmianie pracy. Czuję: złość, smutek. Czyj głos: Rozzłoszczone Dziecko, Wrażliwe Dziecko. Nie chcę (Rozzłoszczone Dziecko): żeby oceniał moje decyzje i mówił mi, co powinienem. Chcę (Wrażliwe Dziecko): żeby docenił, że sam to przemyślałem, i zapytał, jak się z tym czuję. Potrzeba: autonomia, kompetencje i poczucie tożsamości; bezpieczne przywiązanie (akceptacja).",
    wskazowki: ["Emocja nie jest problemem do usunięcia. Jest sygnałem, który warto odczytać.", "„Chcę” nie musi być realne od razu. Ważne, żeby było jasne.", "Jedną potrzebę można zaspokoić na wiele sposobów. Jeśli ta osoba nie da Ci tego, czego chcesz, zapytaj: kto lub co jeszcze może?"]
  },
  pola: [
    { id: "sytuacja", t: "text", l: "Co się wydarzyło?" },
    { id: "emocje", t: "chips", l: "1. Co czuję?", o: L.emocje },
    { id: "glos", t: "chips", l: "2. Czyj to głos?", h: "Możesz zaznaczyć dwie lub trzy odpowiedzi.", o: ["Wrażliwe Dziecko", "Rozzłoszczone Dziecko", "Impulsywne Dziecko", "Krytyk", "Zdrowy Dorosły", "Nie wiem"], max: 3 },
    { id: "s_mowi", t: "sec", l: "3. Co mówi mi ta emocja?" },
    { id: "niechce", t: "area", l: "Że czegoś nie chcę. Czego nie chcę?", h: "To głos Rozzłoszczonego Dziecka: pokazuje, co przekroczyło moje granice.", c: "kr" },
    { id: "chce", t: "area", l: "Że czegoś chcę. Czego chcę zamiast tego?", h: "To głos Wrażliwego Dziecka: pokazuje, czego mi brakuje i za czym tęsknię.", c: "dz" },
    { id: "potrzeba", t: "chips", l: "4. Jaka niezaspokojona potrzeba za tym stoi?", o: L.potrzeby, c: "dz" }
  ],
  podsumowanie: es => [`Najczęstsze emocje: ${topN(es, "emocje") || "–"}`, `Najczęstsze potrzeby: ${topN(es, "potrzeba") || "–"}`, `Czyj głos: ${topN(es, "glos") || "–"}`] },

{ id: "kolo", etap: 2, tytul: "Koło Świadomości", krotko: "Pełne rozpisanie sytuacji: od faktów, przez pragnienia i potrzeby, do rezultatu.", czas: "15 min", kiedy: "2–3 razy w tygodniu, dla jednej ważnej sytuacji",
  opis: {
    cel: "Koło pozwala rozłożyć trudną sytuację na części i zobaczyć cały łańcuch: od faktów, przez ciało, uczucia i myśli, do pragnień, potrzeb, trybów i działań. Najważniejsze jest rozróżnienie pragnień (czego chciałem w tamtej chwili) od potrzeb (co było naprawdę ważne pod spodem) i sprawdzenie, czy potrzeba została zaspokojona.",
    kiedy: "Zacznij od sytuacji, które już minęły i nie są najtrudniejsze. Z czasem możesz przechodzić przez koło w głowie, w trakcie sytuacji.",
    kroki: ["Fakty: co nagrałaby kamera?", "Doznania cielesne: co działo się w ciele?", "Uczucia: jakie emocje i jak silne?", "Myśli: co sobie mówiłeś(-aś), jak to interpretowałeś(-aś)?", "Pragnienia: czego chciałeś(-aś) w tamtej chwili?", "Potrzeby: co było naprawdę ważne pod spodem?", "Tryby: które tryby się włączyły?", "Podjęte działania: co faktycznie zrobiłeś(-aś)?", "Wybory: co mógłby zrobić Zdrowy Dorosły, żeby zaspokoić potrzebę?", "Rezultat: czy potrzeba została zaspokojona?"],
    przyklad: "Fakty: przyjaciel odwołał spotkanie SMS-em. Ciało: ciężar w klatce. Uczucia: smutek 6, złość 4. Myśli: „Nie jestem dla nikogo ważny”. Pragnienie: żeby jednak przyszedł. Potrzeba: bliskość, poczucie bycia ważnym. Tryby: Wrażliwe Dziecko, potem Odłączony Obrońca. Działanie: odpisałem „ok” i zamknąłem się w sobie. Wybór Zdrowego Dorosłego: napisać, że szkoda mi, i zaproponować inny termin. Rezultat: nie.",
    wskazowki: ["Gdy utkniesz na którymś elemencie, przejdź dalej i wróć do niego na końcu.", "Rezultat „nie” to nie porażka. To informacja, nad czym pracować."]
  },
  pola: [
    { id: "fakty", t: "area", l: "Sytuacja i fakty", h: "Co nagrałaby kamera?" },
    { id: "cialo", t: "area", l: "Doznania cielesne" },
    { id: "uczucia", t: "chips", l: "Uczucia", o: L.emocje },
    { id: "sila", t: "scale", l: "Siła uczuć", lo: "słaba", hi: "najsilniejsza" },
    { id: "mysli", t: "area", l: "Myśli" },
    { id: "pragnienia", t: "area", l: "Pragnienia", h: "Czego chciałem(-am) w tamtej chwili?" },
    { id: "potrzeby", t: "chips", l: "Potrzeby", o: L.potrzeby, c: "dz" },
    { id: "tryby", t: "chips", l: "Tryby schematów", o: L.tryby, inne: true },
    { id: "dzialania", t: "area", l: "Podjęte działania" },
    { id: "wybory", t: "area", l: "Wybory w celu zaspokojenia potrzeby", h: "Co mógłby zrobić Zdrowy Dorosły?", c: "zd" },
    { id: "rezultat", t: "choice", l: "Rezultat: czy potrzeby zostały zaspokojone?", o: ["tak", "częściowo", "nie"] },
    { id: "rezultat_opis", t: "area", l: "Komentarz do rezultatu" }
  ],
  podsumowanie: es => [`Rezultat: ${["tak", "częściowo", "nie"].map(r => `${r} – ${es.filter(e => e.data.rezultat === r).length}`).join(", ")}`, `Najczęstsze tryby: ${topN(es, "tryby", 4) || "–"}`, `Najczęstsze potrzeby: ${topN(es, "potrzeby") || "–"}`] },

{ id: "pdt", etap: 2, tytul: "Poznawczy Dziennik Trybów", krotko: "Pogłębiona analiza: pięć aspektów mnie, reakcja uzasadniona i nadmiarowa.", czas: "20 min", kiedy: "dla jednej ważnej sytuacji w tygodniu",
  opis: {
    cel: "Najbardziej rozbudowany dziennik (wg A. Arntza i H. van Genderen). Pomaga zobaczyć, jak w jednej sytuacji działało kilka trybów naraz, oddzielić to, co było uzasadnione, od tego, co nadmiarowe, i zaplanować lepszą reakcję.",
    kiedy: "Raz w tygodniu, dla sytuacji, która była dla Ciebie naprawdę ważna.",
    kroki: ["Opisz wydarzenie, emocje, myśli i zachowanie.", "Przy każdym z pięciu aspektów zapisz, co robił lub mówił w tej sytuacji. Pomiń te, których nie było.", "Oddziel reakcję uzasadnioną od nadmiarowej.", "Zastanów się, jak inne tryby pogorszyły sytuację.", "Zapisz lepsze spojrzenie, lepsze rozwiązanie i to, jak mógłbyś(-abyś) się wtedy czuć."],
    przyklad: "Uzasadnione: byłem rozczarowany, że nikt nie zapytał o moje zdanie. Nadmiarowe: uznałem, że wszyscy mnie lekceważą, i przez dwa dni nie odzywałem się w zespole.",
    wskazowki: ["Jeśli któraś część jest trudna, zostaw ją. Dokończymy razem na sesji."]
  },
  pola: [
    { id: "wydarzenie", t: "area", l: "Wydarzenie aktywujące" },
    { id: "emocje", t: "chips", l: "Emocje", o: L.emocje },
    { id: "sila", t: "scale", l: "Siła emocji", lo: "słaba", hi: "najsilniejsza" },
    { id: "mysli", t: "area", l: "Myśli" },
    { id: "zachowanie", t: "area", l: "Zachowanie" },
    { id: "s1", t: "sec", l: "Pięć aspektów mnie" },
    { id: "obronca", t: "area", l: "Odłączony Obrońca", c: "rs" },
    { id: "wrazliwe", t: "area", l: "Wrażliwe Dziecko", c: "dz" },
    { id: "zle", t: "area", l: "Rozzłoszczone / Impulsywne Dziecko", c: "kr" },
    { id: "krytyk", t: "area", l: "Krytyk", c: "kr" },
    { id: "zd", t: "area", l: "Zdrowy Dorosły", c: "zd" },
    { id: "s2", t: "sec", l: "Moja reakcja" },
    { id: "uzasadniona", t: "area", l: "Która część była uzasadniona?" },
    { id: "nadmiarowa", t: "area", l: "Która część była nadmiarowa?" },
    { id: "pogorszenie", t: "area", l: "Co inne tryby zrobiły, by pogorszyć sytuację?" },
    { id: "s3", t: "sec", l: "Pożądane reakcje", c: "zd" },
    { id: "spojrzenie", t: "area", l: "Jakie spojrzenie byłoby dla mnie lepsze?", c: "zd" },
    { id: "rozwiazanie", t: "area", l: "Co mogłem(-am) zrobić lepiej?", c: "zd" },
    { id: "emocje_po", t: "area", l: "Jak mógłbym/mogłabym się wtedy czuć?" }
  ] },

{ id: "moje-tryby", etap: 2, tytul: "Moja mapa trybów", krotko: "Własne nazwy i opisy moich trybów: jak wyglądają, co mówią, czego potrzebują.", czas: "20 min", kiedy: "raz, po lekcjach o trybach (warto uzupełniać)", karta: true,
  opis: {
    cel: "Tryby łatwiej rozpoznać, gdy mają własne, osobiste nazwy i opisy. „Mała Ola”, „Pan Wymagający”, „Szklana Ściana” zapamiętuje się lepiej niż nazwy z podręcznika.",
    kiedy: "Po przeczytaniu lekcji z etapu 3 Wiedzy. Uzupełniaj, gdy zauważysz coś nowego.",
    kroki: ["Przy każdym trybie wymyśl własną nazwę albo obraz.", "Zapisz, co zwykle mówi, jak się zachowuje, jak go czujesz w ciele.", "Zapisz, kiedy najczęściej się pojawia.", "Przy Dziecku i Zdrowym Dorosłym zapisz, czego potrzebują i co pomaga."],
    przyklad: "Krytyk: „Pan Ołówek”. Mówi: „Popraw to jeszcze raz”. Pojawia się przy pracy i przy rodzicach. W ciele: zaciśnięte szczęki.",
    wskazowki: ["Możesz też narysować swoje tryby w zeszycie i przynieść rysunek na sesję."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Tytuł mapy", h: "np. „Moja mapa – grudzień”" },
    { id: "dziecko", t: "area", l: "Moje Wrażliwe Dziecko", h: "nazwa, ile ma lat, co czuje, czego potrzebuje", c: "dz" },
    { id: "zle", t: "area", l: "Moje Rozzłoszczone / Impulsywne Dziecko", c: "kr" },
    { id: "krytyk", t: "area", l: "Mój Krytyk", h: "nazwa, co mówi, czyim głosem, kiedy się odzywa", c: "kr" },
    { id: "ochrona", t: "area", l: "Moje tryby ochronne", h: "jakie, kiedy, przed czym chronią", c: "rs" },
    { id: "zd", t: "area", l: "Mój Zdrowy Dorosły", h: "nazwa lub obraz, co potrafi, kiedy jest najsilniejszy", c: "zd" },
    { id: "szczesliwe", t: "area", l: "Moje Szczęśliwe Dziecko", h: "co je cieszy, kiedy się pojawia", c: "em" }
  ] },

/* ═════════════ ETAP 3 · ZMIENIAM REAKCJE ═════════════ */
{ id: "karta", etap: 3, tytul: "Karta przypominająca", krotko: "Gotowa odpowiedź Zdrowego Dorosłego na powracającą sytuację. Do czytania w trudnej chwili.", czas: "15 min", kiedy: "przygotuj raz (najlepiej na sesji), czytaj w trudnych chwilach", karta: true, bezDaty: true,
  opis: {
    cel: "Karta przypominająca (karta wspierająca) to klasyczne narzędzie terapii schematów. Gdy schemat jest aktywny, trudno myśleć jasno. Karta przypomina wtedy to, co wiesz w spokojnych chwilach: skąd bierze się ta reakcja, jak wygląda rzeczywistość i co możesz zrobić. Ma cztery części: uznanie emocji, nazwanie schematu, sprawdzenie rzeczywistości i wskazówkę, co zrobić.",
    kiedy: "Przygotuj kartę na sytuację, która często się powtarza i uruchamia schemat. Czytaj ją, gdy ta sytuacja się zdarza, a na początku także codziennie, żeby się utrwaliła.",
    kroki: ["Nazwij kartę, np. „Gdy partner się spóźnia”.", "Uznanie: „Teraz czuję…, bo…”. Nazwij emocję i wyzwalacz bez oceniania.", "Schemat: „Wiem, że to prawdopodobnie mój schemat/tryb…, który powstał, bo… Przez niego mam skłonność do…”.", "Rzeczywistość: „Choć wierzę, że…, to w rzeczywistości… Dowody: …”.", "Do Dziecka: jedno ciepłe zdanie od Zdrowego Dorosłego.", "Działanie: „Dlatego, choć mam ochotę…, zamiast tego…”.", "Gotową kartę przeczytaj na głos. Jeśli coś brzmi fałszywie, popraw to razem z terapeutą."],
    przyklad: "„Gdy szef krytykuje”. Teraz czuję wstyd i lęk, bo szef zwrócił uwagę na błąd. Wiem, że to mój schemat Wadliwości, który powstał, bo w domu każdy błąd oznaczał karę. Przez niego mam skłonność do myślenia, że się nie nadaję. Choć wierzę, że zaraz mnie zwolnią, w rzeczywistości szef uwagi daje wszystkim, a w ocenie rocznej dostałem dobrą opinię. Do Dziecka: „Masz prawo do błędów. Jesteś w porządku”. Dlatego, choć mam ochotę poprawiać wszystko do nocy, poprawię ten jeden punkt i skończę pracę o 17.",
    wskazowki: ["Najlepsze karty są krótkie i pisane Twoim językiem.", "Możesz mieć kilka kart na różne sytuacje. Wszystkie znajdziesz na ekranie Start, w części „Moje karty przypominające”, i otworzysz jednym dotknięciem."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Nazwa karty", h: "np. „Gdy szef krytykuje”" },
    { id: "kiedy", t: "area", l: "Kiedy ta karta mi się przyda?" },
    { id: "uczucie", t: "area", l: "Uznanie: teraz czuję…, bo…" },
    { id: "schemat", t: "area", l: "Schemat: wiem, że to prawdopodobnie mój schemat/tryb…, który powstał, bo… Przez niego mam skłonność do…", c: "dz" },
    { id: "prawda", t: "area", l: "Rzeczywistość: choć wierzę, że…, to w rzeczywistości… Dowody:", c: "zd" },
    { id: "dziecku", t: "area", l: "Do mojego Dziecka mówię…", c: "zd" },
    { id: "robie", t: "area", l: "Działanie: dlatego, choć mam ochotę…, zamiast tego…", c: "zd" }
  ] },

{ id: "zasoby", etap: 3, tytul: "Zasoby Zdrowego Dorosłego", krotko: "Moja lista mocnych stron, wspierających osób, sukcesów i sposobów, które pomagają.", czas: "20 min", kiedy: "przygotuj raz, uzupełniaj co tydzień, czytaj w gorsze dni", karta: true,
  opis: {
    cel: "W trudnej chwili schemat i Krytyk zasłaniają wszystko, co w Tobie dobre i silne. Lista zasobów to „apteczka” Zdrowego Dorosłego: przypomina, na czym możesz się oprzeć i co już nieraz pomogło.",
    kiedy: "Przygotuj w spokojnej chwili. Dopisuj coś przynajmniej raz w tygodniu. Czytaj, gdy jest Ci ciężko albo przed trudną sytuacją.",
    kroki: ["Przejdź po kolei przez wszystkie rubryki. Pisz hasłami.", "Jeśli trudno Ci znaleźć mocne strony, zapytaj: co doceniają we mnie bliscy? Co powiedziałby o mnie przyjaciel?", "Przy „co mi pomaga” wpisz konkretne działania, które naprawdę działały.", "Dopisz zdania-kotwice, które wzmacniają: Twoje albo usłyszane na sesji.", "Wracaj do listy i ją uzupełniaj."],
    przyklad: "Mocne strony: wytrwałość, poczucie humoru, umiem słuchać. Osoby: Kasia, brat, terapeuta. Sukcesy: skończyłem studia mimo pracy, przeprowadziłem się sam. Pomaga: spacer z psem, prysznic, muzyka. Zdanie: „Nie muszę być idealny, żeby być wystarczający”.",
    wskazowki: ["Krytyk może mówić, że to „przechwalanie się”. To nie jest przechwalanie, tylko uczciwa lista faktów."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Tytuł", h: "np. „Moja apteczka”" },
    { id: "mocne", t: "area", l: "Moje mocne strony i umiejętności", c: "zd" },
    { id: "osoby", t: "area", l: "Osoby, na które mogę liczyć", c: "zd" },
    { id: "sukcesy", t: "area", l: "Co już mi się udało (także małe rzeczy)", c: "zd" },
    { id: "pomaga", t: "area", l: "Co mi pomaga, gdy jest trudno", c: "zd" },
    { id: "wartosci", t: "area", l: "Co jest dla mnie ważne (wartości)", c: "zd" },
    { id: "miejsca", t: "area", l: "Miejsca, rzeczy, zmysły, które mnie koją", c: "zd" },
    { id: "zdania", t: "area", l: "Moje zdania-kotwice", c: "zd" }
  ] },

{ id: "zd-obraz", etap: 3, tytul: "Mój Zdrowy Dorosły w obrazie", krotko: "Żywy obraz siebie w najlepszej formie. Do przeczytania przed trudną sytuacją.", czas: "15 min", kiedy: "przygotuj raz (najlepiej po sesji o Zdrowym Dorosłym), czytaj przed trudnymi sytuacjami", karta: true, bezDaty: true,
  opis: {
    cel: "Zdrowy Dorosły jest w Tobie, nawet jeśli w trudnych chwilach trudno go znaleźć. Najłatwiej przywołać go przez wspomnienie sytuacji, w której już nim byłeś(-aś). Im dokładniej ją opiszesz (uczucia, ciało, postawę, obraz siebie), tym łatwiej będzie Ci do niej wrócić, gdy będzie potrzebna. Ćwiczenie pochodzi z pracy z wyobrażeniami w terapii schematów.",
    kiedy: "W spokojnej chwili. Gotową kartę przeczytaj przed sytuacją, która Cię niepokoi, i przypomnij sobie przy tym swoją postawę.",
    kroki: ["Usiądź wygodnie, weź kilka spokojnych oddechów. Możesz zamknąć oczy.", "Przypomnij sobie sytuację, która była trudna, ale poradziłeś(-aś) sobie z nią dobrze i patrzysz na nią z pewną dumą. Wystarczy coś małego.", "Poczuj na nowo, co wtedy czułeś(-aś) i gdzie w ciele to było.", "Znajdź postawę ciała, która pasuje do tego uczucia. Przyjmij ją teraz.", "Wyobraź sobie zdjęcie siebie z tamtej chwili. Co na nim widać?", "Nadaj swojemu Zdrowemu Dorosłemu imię lub nazwę i zapisz zdanie, które mógłby Ci powiedzieć."],
    przyklad: "Sytuacja: spokojnie powiedziałem szefowi, że nie zdążę z dwoma projektami naraz, i zaproponowałem kolejność. Czułem: spokój i dumę, ciepło w klatce piersiowej. Postawa: wyprostowany, stopy mocno na podłodze, spokojny oddech. Na zdjęciu: patrzę prosto, mówię wolno, ręce leżą spokojnie na stole. Nazwa: „Spokojny Kapitan”. Zdanie: „Wiesz, czego potrzebujesz, i możesz to powiedzieć”.",
    wskazowki: ["Jeśli nic nie przychodzi do głowy, poszukaj sytuacji, w której zadbałeś(-aś) o kogoś innego. To też jest Twój Zdrowy Dorosły.", "Możesz mieć kilka takich kart, z różnych sytuacji."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Jak nazywam swojego Zdrowego Dorosłego?", h: "np. „Spokojny Kapitan”, „Mądra Ja”" },
    { id: "sytuacja", t: "area", l: "Sytuacja, w której nim byłem(-am)", h: "Trudna, ale dobrze sobie z nią poradziłem(-am)." },
    { id: "uczucia", t: "area", l: "Co czułem(-am) i gdzie w ciele?", c: "zd" },
    { id: "postawa", t: "area", l: "Jaka postawa ciała do tego pasuje?", c: "zd" },
    { id: "obraz", t: "area", l: "Co widać na moim „zdjęciu” z tamtej chwili?", c: "zd" },
    { id: "zdanie", t: "area", l: "Co mówi do mnie mój Zdrowy Dorosły?", c: "zd" }
  ] },

{ id: "zd-codziennie", etap: 3, tytul: "Codzienne wzmacnianie Zdrowego Dorosłego", krotko: "Wieczorem zaznacz, co dziś wzmocniło Twojego Zdrowego Dorosłego.", czas: "1 min", kiedy: "codziennie wieczorem",
  opis: {
    cel: "Zdrowy Dorosły rośnie jak mięsień: od codziennych, zwykłych czynności. Niektóre zajęcia szczególnie go uruchamiają, np. uczenie się czegoś nowego, ruch czy branie odpowiedzialności. To ćwiczenie pomaga je zauważać i świadomie planować.",
    kiedy: "Codziennie wieczorem, przez co najmniej dwa tygodnie. Wystarczy minuta.",
    kroki: ["Przypomnij sobie dzień.", "Zaznacz wszystko, co dziś zrobiłeś(-aś) z listy. Jeśli zrobiłeś(-aś) coś innego, co Cię wzmocniło, dopisz to.", "Oceń, jak silny był dziś Twój Zdrowy Dorosły.", "Jeśli chcesz, zapisz jedną rzecz, którą zrobisz jutro."],
    przyklad: "Zaznaczone: ruch, odhaczyłem zadanie i nagrodziłem się, rozmowa o tym, co ważne. Siła: 6/10. Jutro: nowy przepis na kolację.",
    wskazowki: ["Jeśli w gorszy dzień nic nie zaznaczysz, to też jest informacja. Zaplanuj wtedy na jutro jedną, najprostszą rzecz z listy.", "Po dwóch tygodniach zobaczysz w raporcie, co najczęściej Cię wzmacnia. Warto mieć te rzeczy w planie tygodnia."]
  },
  pola: [
    { id: "co", t: "chips", l: "Co dziś zrobiłem(-am)?", o: ["nauczyłem(-am) się czegoś nowego", "rozmawiałem(-am) o tym, co ważne", "wziąłem(-ęłam) za coś odpowiedzialność", "ruszałem(-am) się", "coś naprawiłem(-am)", "zadbałem(-am) o zdrowie", "poczytałem(-am)", "zajmowałem(-am) się swoją pasją", "pomogłem(-am) komuś albo coś wyjaśniłem(-am)", "skończyłem(-am) zadanie i nagrodziłem(-am) się", "spróbowałem(-am) czegoś nowego", "napisałem(-am) sobie coś życzliwego"], inne: true, c: "zd" },
    { id: "sila", t: "scale", l: "Jak silny był dziś mój Zdrowy Dorosły?", lo: "prawie go nie było", hi: "bardzo silny" },
    { id: "jutro", t: "text", l: "Co zrobię jutro? (opcjonalnie)", c: "zd" }
  ],
  podsumowanie: es => [`Średnia siła Zdrowego Dorosłego: ${avg(es.map(e => e.data.sila)) ?? "–"}/10`, `Najczęściej: ${topN(es, "co", 4) || "–"}`] },

{ id: "zd-3zdania", etap: 3, tytul: "Zdrowy Dorosły w trzech zdaniach", krotko: "Szybka odpowiedź w trudnej chwili: współczucie, realistyczny wniosek, działanie.", czas: "3 min", kiedy: "w trudnej chwili albo przed sytuacją, która Cię niepokoi",
  opis: {
    cel: "Zdrowy Dorosły odpowiada na trudną sytuację w trzech krokach. Najpierw okazuje współczucie: rozumie, skąd bierze się emocja. Potem wyciąga realistyczny wniosek, który nie jest ani surowy jak Krytyk, ani przerażony jak Dziecko. Na końcu wskazuje, co zrobić. Kolejność jest ważna: bez współczucia wniosek brzmi jak kolejna ocena.",
    kiedy: "Kiedy tylko poczujesz, że odzywa się Krytyk, Dziecko albo tryb ochronny. Z czasem będziesz układać te trzy zdania w głowie, bez zapisywania.",
    kroki: ["Opisz krótko sytuację.", "Współczucie: „To zrozumiałe, że czuję…, bo…”. Uwzględnij swoją historię.", "Realistyczny wniosek: „Ale to nie znaczy, że… W rzeczywistości…”.", "Działanie: „Dlatego teraz…”. Jeden konkretny krok."],
    przyklad: "Sytuacja: mam powiedzieć koleżance, że jej żarty mnie ranią. Współczucie: „To zrozumiałe, że się boję. W domu sprzeciw zawsze kończył się awanturą”. Wniosek: „Ale to nie znaczy, że teraz też tak będzie. Mam prawo powiedzieć, co mi przeszkadza, a ona zwykle reaguje spokojnie”. Działanie: „Dlatego jutro przy kawie powiem jej to jednym zdaniem”.",
    wskazowki: ["Pisz do siebie tak, jak mówiłbyś(-abyś) do bliskiej osoby w tej samej sytuacji.", "Jeśli zdanie o współczuciu brzmi sztucznie, zacznij od: „Każdy na moim miejscu…”."]
  },
  pola: [
    { id: "sytuacja", t: "text", l: "Sytuacja" },
    { id: "wspolczucie", t: "area", l: "1. Współczucie", h: "„To zrozumiałe, że czuję…, bo…”", c: "dz" },
    { id: "wniosek", t: "area", l: "2. Realistyczny wniosek", h: "„Ale to nie znaczy, że… W rzeczywistości…”", c: "zd" },
    { id: "dzialanie", t: "area", l: "3. Działanie", h: "„Dlatego teraz…”", c: "zd" }
  ] },

{ id: "krytyk", etap: 3, tytul: "Karta: granica dla Krytyka", krotko: "Osiem kroków, by postawić Krytykowi granicę i zadbać o Dziecko.", czas: "10 min", kiedy: "gdy Krytyk jest głośny",
  opis: {
    cel: "Gdy już umiesz rozpoznać Krytyka, czas postawić mu granicę. Z Krytykiem się nie negocjuje: Zdrowy Dorosły mówi mu „stop”, a potem zwraca się z ciepłem do Wrażliwego Dziecka, które Krytyk zranił.",
    kiedy: "W chwili, gdy Krytyk jest głośny, albo wieczorem, po takiej sytuacji.",
    kroki: ["Opisz sytuację.", "Zapisz słowa Krytyka dosłownie i oceń, na ile mu wierzysz.", "Sprawdź, co czujesz w ciele.", "Zapytaj, skąd znasz ten głos.", "Zapytaj, co czuje Wrażliwe Dziecko i czego potrzebuje.", "Zbierz fakty, które przeczą Krytykowi.", "Zdrowy Dorosły do Krytyka: krótko i stanowczo, np. „Stop. Nie będziesz tak do mnie mówić”.", "Zdrowy Dorosły do Dziecka: ciepło, jak troskliwy dorosły.", "Zdecyduj, co robisz teraz zamiast dawnej reakcji. Oceń wiarę w Krytyka jeszcze raz."],
    przyklad: "Krytyk: „Znowu przytyłaś, jesteś beznadziejna” (80%). Fakty: zdrowo jem, ruszam się 3 razy w tygodniu. Do Krytyka: „Stop. Nie oceniasz mojego ciała”. Do Dziecka: „Jesteś w porządku taka, jaka jesteś”. Teraz: idę na spacer, zamiast się przebierać pięć razy. Wiara po: 40%.",
    wskazowki: ["Krytyk może na początku głośnieć. Wytrwałość ma tu większe znaczenie niż siła.", "Mów do Krytyka w drugiej osobie („ty”), a do siebie z troską."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "1. Sytuacja" },
    { id: "glos", t: "area", l: "2. Głos Krytyka – dosłownie", c: "kr" },
    { id: "wiara_przed", t: "pct", l: "Na ile wierzę Krytykowi?" },
    { id: "cialo", t: "chips", l: "Co czuję w ciele?", o: L.cialo, inne: true },
    { id: "skad", t: "area", l: "3. Skąd znam ten głos?" },
    { id: "dziecko", t: "area", l: "4. Co czuje Wrażliwe Dziecko i czego potrzebuje?", c: "dz" },
    { id: "fakty", t: "area", l: "5. Fakty: co przeczy Krytykowi?" },
    { id: "do_krytyka", t: "area", l: "6. Zdrowy Dorosły do Krytyka", h: "„Stop. …”", c: "zd" },
    { id: "do_dziecka", t: "area", l: "7. Zdrowy Dorosły do Dziecka", c: "zd" },
    { id: "teraz", t: "area", l: "8. Co zrobię teraz?" },
    { id: "wiara_po", t: "pct", l: "Na ile wierzę Krytykowi teraz?" }
  ],
  podsumowanie: es => [`Wiara w Krytyka: ${przedPo(es, "wiara_przed", "wiara_po", "%")}`] },

{ id: "dowody", etap: 3, tytul: "Dziennik dowodów", krotko: "Codziennie zbieram fakty, które przeczą mojemu schematowi.", czas: "3 min", kiedy: "codziennie wieczorem, przez kilka tygodni",
  opis: {
    cel: "Schemat działa jak filtr: przepuszcza tylko informacje, które go potwierdzają. Dziennik dowodów (pozytywnych danych) celowo zbiera to, co filtr pomija. Po kilku tygodniach masz czarno na białym, że schemat nie mówi całej prawdy.",
    kiedy: "Codziennie wieczorem. Wpisz przekonanie schematu raz, a potem dopisuj dowody.",
    kroki: ["Zapisz przekonanie, z którym pracujesz, np. „Jestem nieciekawy dla ludzi”.", "Oceń, na ile w nie dziś wierzysz.", "Zapisz wszystko z dzisiaj, co mu przeczy, nawet drobiazgi.", "Zapisz przekonanie Zdrowego Dorosłego, które lepiej pasuje do faktów."],
    przyklad: "Przekonanie: „Nikt mnie nie lubi” (70%). Dowody: kolega zaprosił mnie na kawę, sąsiadka zapytała o zdrowie, siostra wysłała zdjęcie. Zdrowy Dorosły: „Są ludzie, którzy mnie lubią i o mnie myślą” (wiara w schemat po tygodniu: 50%).",
    wskazowki: ["Krytyk będzie mówił, że te dowody „się nie liczą”. Zapisz je mimo to.", "Szukaj też dowodów w tym, jak inni na Ciebie reagują, a nie tylko w Twoich osiągnięciach."]
  },
  pola: [
    { id: "przekonanie", t: "text", l: "Przekonanie schematu", c: "kr" },
    { id: "wiara", t: "pct", l: "Na ile w nie dziś wierzę?" },
    { id: "dowody", t: "area", l: "Dzisiejsze dowody, które mu przeczą", h: "nawet małe" , c: "zd" },
    { id: "zdrowe", t: "area", l: "Przekonanie Zdrowego Dorosłego", c: "zd" }
  ],
  podsumowanie: es => { const w = es.slice().sort((a, b) => a.when.localeCompare(b.when)).map(e => e.data.wiara).filter(v => typeof v === "number"); return [`Wiara w przekonanie schematu: ${w.length ? w[0] + "% na początku okresu → " + w[w.length - 1] + "% na końcu" : "–"}`, `Wpisy z dowodami: ${es.filter(e => e.data.dowody).length}`]; } },

{ id: "zyski", etap: 3, tytul: "Zyski i koszty trybu", krotko: "Uczciwy bilans: co daje mi tryb ochronny lub Krytyk, a ile mnie kosztuje.", czas: "15 min", kiedy: "raz, dla wybranego trybu (najlepiej po omówieniu na sesji)", karta: true,
  opis: {
    cel: "Tryby ochronne i Krytyk trwają, bo coś dają: ulgę, poczucie kontroli, ochronę przed bólem. Dopóki tego nie zobaczymy, trudno je zmienić. Bilans pozwala uczciwie zważyć zyski i koszty i zdecydować, co chcesz zmienić.",
    kiedy: "Raz dla każdego trybu, z którym pracujemy. Możesz wracać i dopisywać.",
    kroki: ["Wybierz tryb.", "Zapisz, kiedy się włącza.", "Wypisz wszystkie zyski: co daje Ci na krótko i przed czym chroni. Potraktuj je poważnie.", "Wypisz wszystkie koszty: dla zdrowia, relacji, pracy, radości, poczucia wartości.", "Zastanów się, skąd ten tryb się wziął: kiedy był potrzebny?", "Zapisz wniosek: co chcesz zachować, a co zmienić, i jak zaspokoić tę samą potrzebę zdrowiej."],
    przyklad: "Nadkontrolujący Perfekcjonista. Zyski: nikt mi nic nie zarzuci, czuję kontrolę, chwalą mnie w pracy. Koszty: śpię 5 godzin, nie mam czasu dla bliskich, nigdy nie czuję satysfakcji. Skąd: w domu tylko piątki były „wystarczające”. Wniosek: zostawiam staranność, rezygnuję z poprawiania trzeci raz; zadanie jest „skończone”, gdy spełnia 80% moich standardów.",
    wskazowki: ["Nie oceniaj trybu. Kiedyś był najlepszym rozwiązaniem, jakie miałeś(-aś)."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Tryb", h: "np. Nadkontrolujący Perfekcjonista, Krytyk, Odłączony Samokoiciel" },
    { id: "kiedy", t: "area", l: "Kiedy się włącza?" },
    { id: "zyski", t: "area", l: "Zyski: co mi daje, przed czym chroni?", c: "rs" },
    { id: "koszty", t: "area", l: "Koszty: co mnie kosztuje?", c: "kr" },
    { id: "skad", t: "area", l: "Skąd się wziął? Kiedy był potrzebny?", c: "dz" },
    { id: "wniosek", t: "area", l: "Wniosek: co zachowuję, co zmieniam, jak zaspokoję potrzebę zdrowiej?", c: "zd" }
  ] },

{ id: "listy", etap: 3, tytul: "List, którego nie wyślę", krotko: "List do Krytyka, do siebie z dzieciństwa albo od Zdrowego Dorosłego.", czas: "20–30 min", kiedy: "gdy zaproponuje to terapeuta, zwykle po pracy w wyobraźni lub na krzesłach", karta: true,
  opis: {
    cel: "Pisanie pozwala wyrazić to, czego nie dało się powiedzieć, i utrwalić nowe spojrzenie Zdrowego Dorosłego. List nie jest do wysłania: służy Tobie.",
    kiedy: "W spokojnej chwili, z czasem na emocje po pisaniu.",
    kroki: ["Wybierz rodzaj listu.", "Do Krytyka: napisz, jak na Ciebie działał, czego już nie przyjmujesz i co od dziś będzie inaczej.", "Do siebie z dzieciństwa: napisz, co wiesz teraz, czego wtedy nie wiedziałeś(-aś), co chcesz mu powiedzieć i co obiecujesz.", "Od Zdrowego Dorosłego: napisz do siebie w trudnym momencie, tak jak pisze ktoś mądry, ciepły i obecny.", "Przeczytaj list na głos. Zapisz, co poczułeś(-aś)."],
    przyklad: "„Mały Tomku, wiem, że siedziałeś sam w pokoju i bałeś się, gdy dorośli krzyczeli. To nie była twoja wina. Teraz jestem dorosły i jestem przy tobie. Nie musisz już zasługiwać na uwagę”.",
    wskazowki: ["Mogą pojawić się smutek albo złość. To naturalne. Po pisaniu zrób coś kojącego.", "Możesz przynieść list na sesję albo zachować go tylko dla siebie."]
  },
  pola: [
    { id: "rodzaj", t: "choice", l: "Rodzaj listu", o: ["do Krytyka", "do mnie z dzieciństwa", "od Zdrowego Dorosłego do mnie", "inny"] },
    { id: "nazwa", t: "text", l: "Tytuł", h: "np. „List do Krytyka – grudzień”" },
    { id: "tresc", t: "area", l: "Treść listu" },
    { id: "po", t: "area", l: "Co poczułem(-am), czytając go na głos?" }
  ] },

{ id: "troska", etap: 3, tytul: "Codzienny gest troski", krotko: "Jedna mała rzecz dziennie dla mojego Wrażliwego Dziecka.", czas: "2 min", kiedy: "codziennie",
  opis: {
    cel: "Wrażliwe Dziecko potrzebuje doświadczyć troski, której kiedyś zabrakło. Codzienny, stały gest uczy Zdrowego Dorosłego opiekować się nim także poza sesją.",
    kiedy: "Codziennie. Najlepiej o stałej porze, np. wieczorem.",
    kroki: ["Zrób dla siebie jedną małą, miłą rzecz z myślą o swoim Dziecku: ciepła herbata w ulubionym kubku, koc, spacer, ulubiona muzyka.", "Powiedz do Dziecka jedno ciepłe zdanie.", "Zapisz, jak zareagowało i co poczułeś(-aś)."],
    przyklad: "Kąpiel z ulubionym olejkiem. Powiedziałam: „Dobrze, że jesteś. Zasługujesz na odpoczynek”. Najpierw dziwnie, potem spokój. Ciepło: 5/10.",
    wskazowki: ["Na początku może to wydawać się sztuczne albo wywoływać smutek. To normalne."]
  },
  pola: [
    { id: "gest", t: "area", l: "Co dziś zrobiłem(-am) dla swojego Dziecka?", c: "dz" },
    { id: "slowa", t: "area", l: "Co mu powiedziałem(-am)?", c: "zd" },
    { id: "reakcja", t: "area", l: "Jak zareagowało? Co poczułem(-am)?" },
    { id: "cieplo", t: "scale", l: "Na ile poczułem(-am) ciepło wobec siebie?", lo: "wcale", hi: "bardzo" }
  ],
  podsumowanie: es => [`Średnio ciepło wobec siebie: ${avg(es.map(e => e.data.cieplo)) ?? "–"}/10`] },

{ id: "bezpieczne", etap: 3, tytul: "Bezpieczne miejsce", krotko: "Krótki dziennik praktyki ćwiczenia wyobrażeniowego „bezpieczne miejsce”.", czas: "5–10 min", kiedy: "codziennie lub co drugi dzień, po wprowadzeniu ćwiczenia na sesji",
  opis: {
    cel: "Bezpieczne miejsce to wyobrażenie, w którym czujesz spokój i ochronę. Regularna praktyka uczy ciało szybko się uspokajać i przygotowuje do pracy w wyobraźni na sesjach.",
    kiedy: "Codziennie albo co drugi dzień, w spokojnym momencie. Później także przed trudną sytuacją.",
    kroki: ["Usiądź wygodnie, zamknij oczy albo patrz w jeden punkt.", "Przywołaj swoje miejsce (prawdziwe albo wymyślone). Zobacz kolory i światło.", "Usłysz dźwięki, poczuj zapachy, temperaturę, podłoże pod sobą.", "Zauważ spokój w ciele. Możesz dodać gest-kotwicę, np. dłoń na mostku.", "Po kilku minutach wróć powoli do pokoju. Zapisz, jak było."],
    przyklad: "Plaża o zachodzie, ciepły piasek, szum fal. Napięcie 6 → 3. Na chwilę pojawiła się myśl o pracy, wróciłem do szumu fal.",
    wskazowki: ["Jeśli w miejscu pojawi się coś niepokojącego, otwórz oczy i wybierz inne miejsce albo porozmawiamy o tym na sesji.", "Miejsce nie musi być idealne. Ważne, żeby było Twoje."]
  },
  pola: [
    { id: "miejsce", t: "text", l: "Moje miejsce" },
    { id: "minuty", t: "num", l: "Ile minut?", jedn: "min" },
    { id: "przed", t: "scale", l: "Napięcie przed", lo: "spokój", hi: "bardzo silne" },
    { id: "po", t: "scale", l: "Napięcie po", lo: "spokój", hi: "bardzo silne" },
    { id: "uwagi", t: "area", l: "Co zauważyłem(-am)?" }
  ],
  podsumowanie: es => [`Praktyka: ${es.length} razy`, `Napięcie: ${przedPo(es, "przed", "po")}`] },

{ id: "interpretacja", etap: 3, tytul: "STOP: zmień interpretację", krotko: "Gdy pierwsza interpretacja budzi silną emocję: lęk, smutek, złość, wstyd, poczucie winy albo zazdrość.", czas: "10 min", kiedy: "gdy emocja jest silna (od 5/10)",
  opis: {
    cel: "Pierwsza interpretacja często przybiera jedną z powtarzalnych form: katastroficzną (lęk), czarnowidzką (smutek), wrogą (złość), obwiniającą siebie (poczucie winy), zawstydzającą (wstyd), odrzucającą lub porzucającą (smutek, lęk), nieufną, porównującą (zazdrość), bezradną, wymagającą albo skupioną na niesprawiedliwości. Rozpoznanie, w którą z nich wpadasz, to już połowa drogi. Ćwiczenie pomaga zatrzymać się przy pierwszej interpretacji, oddzielić ją od faktów i znaleźć inne: realistyczne, życzliwsze, a czasem zabawne.",
    kiedy: "Gdy emocja przekracza 5/10. Przy złości: nie odpisuj i nie podejmuj decyzji, dopóki emocja nie opadnie.",
    kroki: ["S – Stop: nazwij emocję, jej siłę i pierwszą interpretację. Zaznacz, jakiego jest rodzaju (może być kilka). Oceń wiarę w nią.", "T – Krok w tył: kilka oddechów, dystans.", "O – Oddziel fakty od interpretacji (test kamery) i sprawdź pułapki myślenia.", "P – Przeformułuj: znajdź co najmniej trzy inne wersje, jedną zabawną i jedną najbardziej realistyczną.", "Oceń ponownie emocję i wiarę. Zdecyduj, co robisz dalej."],
    przyklad: "Szef napisał: „Porozmawiamy jutro”. Katastroficzna: „Zwolni mnie” (80%, lęk 8). Fakty: jedno zdanie, bez tonu. Inne wersje: chce omówić projekt, ma nowe zadanie, chce coś zaplanować. Zabawna: zwiastun filmowy „Jeden mail. Jedna noc. Jutro o dziesiątej…”. Realistyczna: „Nie wiem, o co chodzi, dowiem się jutro”. Po: 40%, lęk 4.",
    wskazowki: ["Przy złości humor ma obniżać napięcie, a nie służyć jako broń.", "Pułapki myślenia: przepowiadanie przyszłości, czytanie w myślach, przypisywanie złych intencji, uogólnianie, etykietowanie, filtr, „powinności”."]
  },
  pola: [
    { id: "s1", t: "sec", l: "S – Stop: zauważ" },
    { id: "sytuacja", t: "area", l: "Sytuacja" },
    { id: "rodzaj", t: "chips", l: "Rodzaj interpretacji", o: ["katastroficzna: „stanie się coś strasznego” (lęk)", "czarnowidzka: „nic się nie uda, zawsze tak będzie” (smutek)", "wroga: „robi mi to celowo” (złość)", "obwiniająca siebie: „to moja wina” (poczucie winy)", "zawstydzająca: „wyszedłem(-am) na idiotę” (wstyd)", "odrzucająca: „nie jestem dla nikogo ważny(-a)” (smutek, żal)", "porzucająca: „zostawi mnie” (lęk)", "nieufna: „chce mnie wykorzystać” (lęk, złość)", "porównująca: „inni mają lepiej” (zazdrość)", "bezradna: „nic nie mogę zrobić” (lęk, smutek)", "wymagająca: „musi być idealnie” (niepokój)", "niesprawiedliwość: „to nie fair” (złość, żal)"] },
    { id: "emocje", t: "chips", l: "Emocja", o: L.emocje },
    { id: "sila_przed", t: "scale", l: "Siła emocji", lo: "słaba", hi: "najsilniejsza" },
    { id: "interpretacja", t: "area", l: "Moja pierwsza interpretacja", c: "kr" },
    { id: "wiara_przed", t: "pct", l: "Na ile w nią wierzę?" },
    { id: "s2", t: "sec", l: "O – Oddziel fakty" },
    { id: "fakty", t: "area", l: "Fakty (test kamery)" },
    { id: "pulapki", t: "chips", l: "Pułapki myślenia", o: ["przepowiadanie przyszłości", "czytanie w myślach", "złe intencje", "uogólnianie", "etykietowanie", "filtr", "„powinności”"] },
    { id: "s3", t: "sec", l: "P – Przeformułuj", c: "zd" },
    { id: "inne", t: "area", l: "Co najmniej trzy inne wersje", c: "zd" },
    { id: "komiczna", t: "area", l: "Wersja zabawna", c: "zd" },
    { id: "realistyczna", t: "area", l: "Najbardziej realistyczna wersja", c: "zd" },
    { id: "sila_po", t: "scale", l: "Siła emocji teraz", lo: "słaba", hi: "najsilniejsza" },
    { id: "wiara_po", t: "pct", l: "Na ile teraz wierzę w pierwszą interpretację?" },
    { id: "dalej", t: "area", l: "Co teraz robię?" }
  ],
  podsumowanie: es => [`Siła emocji: ${przedPo(es, "sila_przed", "sila_po")}`, `Wiara w interpretację: ${przedPo(es, "wiara_przed", "wiara_po", "%")}`, `Rodzaje: ${topN(es, "rodzaj") || "–"}`] },

{ id: "zlosc", etap: 3, tytul: "Termometr złości", krotko: "Najwyższy poziom złości w ciągu dnia, wczesne sygnały i co pomogło.", czas: "3 min", kiedy: "codziennie wieczorem",
  opis: {
    cel: "Złość jest zdrowym sygnałem naruszonej granicy lub niesprawiedliwości. Problem pojawia się, gdy rośnie tak szybko, że przejmuje ster. Termometr uczy zauważać ją wcześniej, gdy jeszcze łatwo zawrócić.",
    kiedy: "Codziennie wieczorem, także w spokojne dni (wtedy wpisz niski poziom).",
    kroki: ["Zaznacz najwyższy poziom złości z dnia: 0–3 zielona strefa, 4–6 żółta (czas na STOP), 7–10 czerwona (przerwa, bez decyzji i wiadomości).", "Opisz sytuację.", "Zaznacz wczesne sygnały i moment, w którym je zauważyłeś(-aś).", "Sprawdź, co było pod złością.", "Zapisz, co zrobiłeś(-aś) i co pomogło."],
    przyklad: "7/10. Korek i spóźnienie na spotkanie. Zaciśnięte pięści, tunel w myślach, zauważyłem w połowie. Pod spodem: zmęczenie i lęk przed oceną. Pomogło: muzyka i trzy wolne oddechy.",
    wskazowki: ["Złość często przykrywa smutek, lęk, wstyd albo zmęczenie."]
  },
  pola: [
    { id: "poziom", t: "scale", l: "Najwyższy poziom złości dzisiaj", lo: "spokój", hi: "wybuch" },
    { id: "sytuacja", t: "area", l: "W jakiej sytuacji?" },
    { id: "sygnaly", t: "chips", l: "Wczesne sygnały", o: ["zaciśnięta szczęka", "zaciśnięte pięści", "gorąco na twarzy", "szybki oddech", "podniesiony głos", "tunel w myślach", "chęć natychmiastowej reakcji"], inne: true },
    { id: "zauwazenie", t: "choice", l: "Kiedy zauważyłem(-am) złość?", o: ["na początku", "w połowie", "na szczycie", "dopiero po fakcie"] },
    { id: "pod", t: "chips", l: "Co było pod złością?", o: ["smutek", "lęk", "wstyd", "zmęczenie", "poczucie niesprawiedliwości", "bezradność", "nic innego"], inne: true, c: "dz" },
    { id: "zrobilem", t: "area", l: "Co zrobiłem(-am)? Co pomogło?", c: "zd" }
  ],
  podsumowanie: es => { const p = es.map(e => e.data.poziom).filter(v => typeof v === "number"); return [`Średni poziom: ${avg(p) ?? "–"}/10, najwyższy: ${p.length ? Math.max(...p) : "–"}, dni w czerwonej strefie: ${p.filter(v => v >= 7).length}`, `Pod złością: ${topN(es, "pod") || "–"}`]; } },

{ id: "liscie", etap: 3, tytul: "Liście na strumieniu", krotko: "Dziennik praktyki: obserwowanie myśli z dystansu.", czas: "5–10 min", kiedy: "codziennie, przez co najmniej dwa tygodnie",
  opis: {
    cel: "Ćwiczenie z terapii akceptacji i zaangażowania (ACT). Uczy patrzeć na myśli, a nie przez nie: zauważać je jako zdarzenia w głowie, które przychodzą i odchodzą.",
    kiedy: "Codziennie, kilka minut, najlepiej o stałej porze.",
    kroki: ["Usiądź wygodnie. Zamknij oczy albo patrz w jeden punkt.", "Wyobraź sobie, że siedzisz na brzegu spokojnego strumienia, po którym płyną liście.", "Każdą myśl połóż na liściu i pozwól jej odpłynąć: słowa, obrazy, plany, także „to nie działa”.", "Gdy zauważysz, że myśl Cię porwała, łagodnie wróć na brzeg.", "Po ćwiczeniu zapisz krótko, jak było."],
    przyklad: "8 min · łatwość 4/10 · porwania 4–10 · myśli: lista zakupów, rozmowa z szefem, „robię to źle”.",
    wskazowki: ["Na początku to się nie udaje i tak ma być. Każdy powrót na brzeg to jedno „powtórzenie”.", "Celem nie jest relaks ani pusta głowa, tylko zauważanie."]
  },
  pola: [
    { id: "minuty", t: "num", l: "Ile minut ćwiczyłem(-am)?", jedn: "min" },
    { id: "latwosc", t: "scale", l: "Jak łatwo było obserwować myśli?", lo: "ciągle porywały", hi: "łatwo" },
    { id: "porwania", t: "choice", l: "Ile razy zauważyłem(-am), że myśl mnie porwała?", o: ["ani razu", "1–3", "4–10", "więcej"] },
    { id: "mysli", t: "area", l: "Jakie myśli płynęły?" },
    { id: "trudne", t: "area", l: "Co było trudne lub ciekawe?" }
  ],
  podsumowanie: es => { const sum = es.reduce((s, e) => s + (Number(e.data.minuty) || 0), 0); return [`Praktyka: ${es.length} razy, łącznie ${sum} min`, `Średnia łatwość: ${avg(es.map(e => e.data.latwosc)) ?? "–"}/10`]; } },

{ id: "stop-act", etap: 3, tytul: "STOP: chwila wolności", krotko: "Technika z terapii DBT: zatrzymaj się, cofnij się, obserwuj, a dopiero potem działaj.", czas: "2 min", kiedy: "w chwili silnej emocji albo gdy czujesz, że zaraz zareagujesz „po staremu”; ćwicz też w spokojnych chwilach",
  opis: {
    cel: "Między bodźcem a reakcją jest przestrzeń, a w niej wolność wyboru. STOP to technika z terapii dialektyczno-behawioralnej (DBT). Pomaga tę przestrzeń odzyskać: zatrzymać automatyczną reakcję, wrócić do teraźniejszości i dopiero wtedy wybrać, co zrobić.",
    kiedy: "Gdy emocja rośnie i czujesz, że zaraz coś powiesz albo zrobisz pod jej wpływem. Ćwicz też w spokojnych chwilach, wtedy łatwiej sięgnąć po STOP w trudnej sytuacji.",
    kroki: ["S – Stop, zatrzymaj się: zamrzyj na chwilę. Nic nie mów, nic nie rób, nie odpisuj.", "T – Take a step back, zrób krok w tył: wycofaj się mentalnie z sytuacji (a jeśli trzeba, także fizycznie). Weź kilka spokojnych oddechów, z wydechem dłuższym niż wdech.", "O – Observe, obserwuj: zauważ, co się dzieje dookoła i w Tobie. Złap kontakt z teraźniejszością: dotknij czegoś (stołu, oparcia krzesła, własnych dłoni), ponazywaj to, co widzisz i słyszysz, poczuj stopy na podłodze.", "P – Proceed, działaj uważnie: dopiero teraz zdecyduj, co zrobić. Zapytaj: co pomoże mi w tej sytuacji, a co ją pogorszy?"],
    przyklad: "Kłótnia na czacie, chcę natychmiast odpisać coś ostrego. S: odkładam telefon. T: wstaję od biurka, trzy wolne oddechy. O: dotykam chłodnego parapetu, nazywam: „szare niebo, szum lodówki, kubek na stole”. Złość spada z 8 do 5. P: odpiszę za pół godziny, spokojnie, jednym zdaniem.",
    wskazowki: ["Najważniejsze jest S: samo zatrzymanie daje czas, którego emocja nie lubi.", "Krok O nie polega na analizowaniu. Chodzi o kontakt ze zmysłami i z tym, co jest tu i teraz."]
  },
  pola: [
    { id: "co", t: "text", l: "Co się działo?" },
    { id: "emocje", t: "chips", l: "Co czułem(-am)?", o: L.emocje },
    { id: "sila", t: "scale", l: "Siła emocji przed STOP", lo: "słaba", hi: "najsilniejsza" },
    { id: "s_s", t: "sec", l: "S i T – Zatrzymaj się, zrób krok w tył" },
    { id: "krok", t: "area", l: "Jak się zatrzymałem(-am) i wycofałem(-am)?", h: "np. odłożyłem telefon, wyszedłem do innego pokoju, trzy oddechy" },
    { id: "s_o", t: "sec", l: "O – Obserwuj" },
    { id: "zauwazam", t: "area", l: "Co zauważyłem(-am) wokół siebie i w sobie?", h: "Czego dotknąłem(-am), co nazwałem(-am), co słyszałem(-am)?" },
    { id: "s_p", t: "sec", l: "P – Działaj uważnie", c: "zd" },
    { id: "wybor", t: "area", l: "Co wybrałem(-am)?", c: "zd" },
    { id: "sila_po", t: "scale", l: "Siła emocji po STOP", lo: "słaba", hi: "najsilniejsza" }
  ],
  podsumowanie: es => [`Siła emocji: ${przedPo(es, "sila", "sila_po")}`, `Najczęstsze emocje: ${topN(es, "emocje") || "–"}`] },

{ id: "ugruntowanie", etap: 3, tytul: "Powrót do tu i teraz", krotko: "Które techniki ugruntowania działają u mnie najlepiej.", czas: "2 min", kiedy: "po użyciu techniki ugruntowania",
  opis: {
    cel: "Gdy emocji jest za dużo (panika, złość) albo za mało (odrętwienie, „odcięcie”), wypadasz z okna tolerancji. Ugruntowanie pomaga wrócić. Dziennik pokazuje, które techniki działają właśnie u Ciebie.",
    kiedy: "Po każdym użyciu techniki. Ćwicz je też w spokojne dni.",
    kroki: ["Opisz, co się działo i czy byłeś(-aś) za bardzo pobudzony(-a), czy odcięty(-a).", "Oceń napięcie przed.", "Zastosuj technikę: 5-4-3-2-1 (5 rzeczy widzę, 4 słyszę, 3 czuję dotykiem, 2 zapachy, 1 smak), stopy mocno na podłodze, oddech 4–6, chłodna woda na dłonie, nazywanie „gdzie jestem, kiedy, ile mam lat”, ruch.", "Oceń napięcie po."],
    przyklad: "Panika w tramwaju · pobudzenie · 8 → 4 · 5-4-3-2-1 i stopy na podłodze.",
    wskazowki: ["Jeśli emocje są bardzo silne (8–10), najpierw ugruntowanie, wpis później."]
  },
  pola: [
    { id: "kiedy", t: "text", l: "Co się działo?" },
    { id: "stan", t: "choice", l: "Byłem(-am)…", o: ["za bardzo pobudzony(-a)", "odcięty(-a), odrętwiały(-a)", "trudno powiedzieć"] },
    { id: "przed", t: "scale", l: "Napięcie przed", lo: "spokój", hi: "bardzo silne" },
    { id: "techniki", t: "chips", l: "Co zastosowałem(-am)?", o: ["5-4-3-2-1", "stopy na podłodze", "oddech z dłuższym wydechem", "chłodna woda na dłonie", "ciepły napój", "nazywanie: gdzie jestem, kiedy", "ruch, spacer", "kotwica: przedmiot, zapach, zdanie", "kontakt z bliską osobą", "bezpieczne miejsce"], inne: true, c: "zd" },
    { id: "po", t: "scale", l: "Napięcie po", lo: "spokój", hi: "bardzo silne" }
  ],
  podsumowanie: es => [`Napięcie: ${przedPo(es, "przed", "po")}`, `Najczęstsze techniki: ${topN(es, "techniki") || "–"}`] },

/* ═════════════ ETAP 4 · DZIAŁAM PO NOWEMU ═════════════ */
{ id: "eksperyment", etap: 4, tytul: "Eksperyment behawioralny", krotko: "Sprawdzam w praktyce, czy to, co przewiduje schemat, naprawdę się dzieje.", czas: "10 min przed + 5 min po", kiedy: "raz w tygodniu, zaplanowany na sesji lub samodzielnie",
  opis: {
    cel: "Schemat przewiduje, co się stanie („jeśli odmówię, odrzucą mnie”), i przez to unikamy nowych zachowań. Eksperyment to bezpieczny test: robisz coś inaczej i porównujesz przewidywanie z tym, co się naprawdę wydarzyło. Nowe doświadczenie zmienia schemat skuteczniej niż przekonywanie.",
    kiedy: "Planuj przed sytuacją, uzupełniaj po niej. Zaczynaj od małych kroków.",
    kroki: ["Opisz przekonanie, które chcesz sprawdzić, i oceń, na ile w nie wierzysz.", "Zaplanuj eksperyment: co dokładnie zrobisz, kiedy, z kim.", "Zapisz przewidywanie: co Twoim zdaniem się stanie? Jak to rozpoznasz?", "Zapisz, co może przeszkodzić, i jak sobie z tym poradzisz.", "Przeprowadź eksperyment.", "Zapisz, co się naprawdę wydarzyło, czego się nauczyłeś(-aś) i jak teraz oceniasz przekonanie."],
    przyklad: "Przekonanie: „Jeśli poproszę o pomoc, uznają mnie za słabego” (80%). Eksperyment: w środę poproszę kolegę o sprawdzenie arkusza. Przewidywanie: skrzywi się, powie coś złośliwego. Wynik: powiedział „jasne” i podziękował, że pytam. Wniosek: proszenie o pomoc jest normalne. Wiara po: 40%.",
    wskazowki: ["Nie ma nieudanych eksperymentów. Nawet gdy przewidywanie się sprawdzi, uczysz się czegoś ważnego i omówimy to na sesji.", "Krytyk może próbować odwieść Cię od eksperymentu. Zapisz, co mówi."]
  },
  pola: [
    { id: "s1", t: "sec", l: "Przed eksperymentem" },
    { id: "przekonanie", t: "area", l: "Przekonanie, które sprawdzam", c: "kr" },
    { id: "wiara_przed", t: "pct", l: "Na ile w nie wierzę?" },
    { id: "plan", t: "area", l: "Co dokładnie zrobię? Kiedy, z kim?" },
    { id: "przewidywanie", t: "area", l: "Co przewiduję? Jak to rozpoznam?" },
    { id: "przeszkody", t: "area", l: "Co może przeszkodzić i jak sobie poradzę?" },
    { id: "s2", t: "sec", l: "Po eksperymencie", c: "zd" },
    { id: "wynik", t: "area", l: "Co się naprawdę wydarzyło?", c: "zd" },
    { id: "wniosek", t: "area", l: "Czego się nauczyłem(-am)?", c: "zd" },
    { id: "wiara_po", t: "pct", l: "Na ile teraz wierzę w przekonanie?" }
  ],
  podsumowanie: es => [`Eksperymenty: ${es.length}, z wynikiem: ${es.filter(e => e.data.wynik).length}`, `Wiara w przekonania: ${przedPo(es, "wiara_przed", "wiara_po", "%")}`] },

{ id: "asertywnosc", etap: 4, tytul: "Wyrażam potrzebę", krotko: "Jedno „nie”, jedna prośba albo własne zdanie w tygodniu, i co z tego wyszło.", czas: "5 min", kiedy: "raz–dwa razy w tygodniu",
  opis: {
    cel: "Tryb Uległy i Krytyk często uczą, że własne potrzeby są mniej ważne. Zdrowy Dorosły umie powiedzieć, czego chce, odmówić i postawić granicę: spokojnie, bez ataku i bez przepraszania za to, że ma potrzeby.",
    kiedy: "Zaplanuj jedną małą sytuację w tygodniu. Zacznij od łatwiejszych osób i spraw.",
    kroki: ["Wybierz sytuację: odmowa, prośba, własne zdanie albo granica.", "Nazwij potrzebę, o którą dbasz.", "Ułóż zdanie w formie „ja”: „Kiedy…, czuję…, potrzebuję… Czy możesz…?” albo krótko: „Nie, dziękuję, tym razem nie dam rady”.", "Zapisz, co przewidywał Krytyk albo tryb Uległy.", "Powiedz to. Zwróć uwagę na ton i postawę: spokojnie, bez tłumaczenia się.", "Zapisz, co się wydarzyło i jak się czułeś(-aś)."],
    przyklad: "Odmowa mamie, która chciała, żebym przyjechał w sobotę. Potrzeba: odpoczynek. Zdanie: „Mamo, w tę sobotę nie przyjadę, potrzebuję odpocząć. Mogę zadzwonić w niedzielę”. Krytyk: „Będzie jej przykro, jesteś egoistą”. Wynik: było jej trochę przykro, ale powiedziała „rozumiem”. Ja: poczucie winy 4/10, ale też ulga i duma.",
    wskazowki: ["Poczucie winy po postawieniu granicy jest normalne. Nie znaczy, że zrobiłeś(-aś) coś złego.", "Nie musisz się tłumaczyć. Jedno zdanie wyjaśnienia wystarczy."]
  },
  pola: [
    { id: "rodzaj", t: "choice", l: "Co zrobiłem(-am)?", o: ["odmówiłem(-am)", "poprosiłem(-am) o coś", "powiedziałem(-am) swoje zdanie", "postawiłem(-am) granicę"] },
    { id: "sytuacja", t: "area", l: "Sytuacja i z kim" },
    { id: "potrzeba", t: "chips", l: "O jaką potrzebę zadbałem(-am)?", o: L.potrzeby },
    { id: "zdanie", t: "area", l: "Co dokładnie powiedziałem(-am)?", c: "zd" },
    { id: "krytyk", t: "area", l: "Co przewidywał Krytyk / tryb Uległy?", c: "kr" },
    { id: "wynik", t: "area", l: "Co się naprawdę wydarzyło?" },
    { id: "trudnosc", t: "scale", l: "Jak trudne to było?", lo: "łatwe", hi: "bardzo trudne" },
    { id: "satysfakcja", t: "scale", l: "Jak się z tym czuję?", lo: "źle", hi: "bardzo dobrze" }
  ],
  podsumowanie: es => [`Próby: ${es.length} (${topN(es, "rodzaj", 4) || "–"})`, `Trudność: ${avg(es.map(e => e.data.trudnosc)) ?? "–"}/10, satysfakcja: ${avg(es.map(e => e.data.satysfakcja)) ?? "–"}/10`] },

{ id: "wartosci", etap: 4, tytul: "Mały krok w stronę wartości", krotko: "Plan i realizacja małych kroków zgodnych z tym, co ważne.", czas: "3 min", kiedy: "zaplanuj na początku tygodnia, uzupełnij po zrobieniu",
  opis: {
    cel: "Wartości to kierunki, które nadają życiu sens. Małe kroki zamieniają je na codzienne działanie i wzmacniają Zdrowego Dorosłego.",
    kiedy: "Na początku tygodnia zaplanuj 2–3 kroki. Po zrobieniu wróć do wpisu i uzupełnij.",
    kroki: ["Wybierz obszar i wartość.", "Zaplanuj krok w wersji minimalnej: 2–10 minut, wykonalny nawet w gorszy dzień. Co, kiedy, gdzie?", "Po zrobieniu zaznacz, czy się udało, i zapisz, jak było, bez oceniania."],
    przyklad: "Relacje · bycie uważnym przyjacielem · w czwartek napiszę do Ani i zapytam, jak poszła rozmowa o pracę · tak · ucieszyła się, rozmawiałyśmy pół godziny.",
    wskazowki: ["Jeśli krok się nie udał, zmniejsz go, a nie rezygnuj."]
  },
  pola: [
    { id: "obszar", t: "choice", l: "Obszar", o: ["relacje", "praca i rozwój", "zdrowie i odpoczynek", "przyjemność i radość"] },
    { id: "wartosc", t: "text", l: "Wartość" },
    { id: "krok", t: "area", l: "Mały krok: co, kiedy, gdzie?", c: "zd" },
    { id: "zrobione", t: "choice", l: "Czy się udało?", o: ["tak", "częściowo", "jeszcze nie"] },
    { id: "jak", t: "area", l: "Jak było?" }
  ],
  podsumowanie: es => [`Kroki: ${es.length}, zrobione: ${es.filter(e => e.data.zrobione === "tak").length}, częściowo: ${es.filter(e => e.data.zrobione === "częściowo").length}`] },

{ id: "radosc", etap: 4, tytul: "Dziennik Szczęśliwego Dziecka", krotko: "Chwile radości, zabawy, ciekawości i lekkości, które celowo zapraszam.", czas: "3 min", kiedy: "codziennie albo kilka razy w tygodniu",
  opis: {
    cel: "Szczęśliwe Dziecko pojawia się, gdy potrzeby są zaspokojone. U wielu osób ma bardzo mało miejsca, bo Krytyk mówi, że zabawa to strata czasu. Ten dziennik pomaga zapraszać je częściej i zauważać, co je budzi.",
    kiedy: "Zaplanuj co najmniej jedną „niepraktyczną” przyjemność w tygodniu. Zapisuj też spontaniczne dobre chwile.",
    kroki: ["Zrób coś tylko dla przyjemności, bez celu i bez „produktywności”.", "Zapisz, co to było i co poczułeś(-aś).", "Zauważ, czy odezwał się Krytyk („szkoda czasu”), i co mu odpowiedziałeś(-aś).", "Oceń radość."],
    przyklad: "Lepienie pierogów z córką i wygłupy z mąką. Radość 8/10. Krytyk: „Bałagan, a ty masz maile do odpisania”. Odpowiedź: „Maile poczekają, to jest ważniejsze”.",
    wskazowki: ["Przypomnij sobie, co cieszyło Cię jako dziecko: rysowanie, budowanie, taniec, przyroda, muzyka. Często warto do tego wrócić."]
  },
  pola: [
    { id: "co", t: "area", l: "Co sprawiło mi radość?", c: "em" },
    { id: "uczucia", t: "chips", l: "Co poczułem(-am)?", o: ["radość", "lekkość", "ciekawość", "spokój", "bliskość", "duma", "wdzięczność", "ekscytacja"], inne: true, c: "em" },
    { id: "krytyk", t: "area", l: "Czy odezwał się Krytyk? Co mu odpowiedziałem(-am)?", c: "kr" },
    { id: "radosc", t: "scale", l: "Radość", lo: "trochę", hi: "ogromna" }
  ],
  podsumowanie: es => [`Chwile radości: ${es.length}, średnio ${avg(es.map(e => e.data.radosc)) ?? "–"}/10`] },

{ id: "dobre", etap: 4, tytul: "Dobre chwile i to, co zrobione", krotko: "Wieczorem: trzy rzeczy zrobione i jedna dobra chwila.", czas: "3 min", kiedy: "codziennie wieczorem",
  opis: {
    cel: "Krytyk i przygnębienie widzą głównie to, co się nie udało. To ćwiczenie uczy dostrzegać resztę i buduje poczucie sprawczości.",
    kiedy: "Codziennie wieczorem, najlepiej przed snem.",
    kroki: ["Wypisz trzy rzeczy, które dziś zrobiłeś(-aś), także drobne.", "Zapisz jedną dobrą chwilę.", "Zaznacz, jaka potrzeba była wtedy zaspokojona.", "Oceń nastrój dnia."],
    przyklad: "Zrobione: wstałem mimo zmęczenia, odpisałem na trudny mail, ugotowałem obiad. Dobra chwila: kawa na balkonie w słońcu. Potrzeba: odpoczynek. Nastrój 6/10.",
    wskazowki: ["„Wstałem z łóżka” w trudny dzień to naprawdę się liczy."]
  },
  pola: [
    { id: "zrobione", t: "area", l: "Trzy rzeczy, które dziś zrobiłem(-am)" },
    { id: "chwila", t: "area", l: "Jedna dobra chwila", c: "em" },
    { id: "potrzeba", t: "chips", l: "Która potrzeba była wtedy zaspokojona?", o: L.potrzeby },
    { id: "nastroj", t: "scale", l: "Nastrój dnia", lo: "bardzo zły", hi: "bardzo dobry" }
  ],
  podsumowanie: es => [`Średni nastrój: ${avg(es.map(e => e.data.nastroj)) ?? "–"}/10`, `Zaspokajane potrzeby: ${topN(es, "potrzeba") || "–"}`] },

{ id: "plan", etap: 4, tytul: "Mój plan na trudniejsze dni", krotko: "Sygnały ostrzegawcze, co pomaga, kto wspiera. Plan zapobiegania nawrotom.", czas: "20 min", kiedy: "pod koniec terapii (warto aktualizować)", karta: true,
  opis: {
    cel: "Schematy słabną, ale w okresach stresu, zmęczenia czy zmian mogą wracać. Plan pomaga wcześnie rozpoznać, że stary wzorzec przejmuje ster, i szybko sięgnąć po to, co działa.",
    kiedy: "Pod koniec terapii, najlepiej razem na sesji. Aktualizuj, gdy coś się zmieni.",
    kroki: ["Wypisz wczesne sygnały ostrzegawcze: zachowania, myśli, odczucia.", "Wypisz sytuacje, które zwykle uruchamiają schemat.", "Wypisz ćwiczenia i działania, które u Ciebie najlepiej działają.", "Zapisz osoby, które mogą Cię wesprzeć, i jak je poprosić.", "Zapisz, po czym poznasz, że warto wrócić na kilka konsultacji.", "Dodaj jedno zdanie od Zdrowego Dorosłego na taki dzień."],
    przyklad: "Sygnały: pracuję po 22, przestaję dzwonić do znajomych, Krytyk głośnieje. Pomaga: Koło Świadomości, spacer, karta „Gdy szef krytykuje”. Osoby: Ania, brat. Konsultacja: gdy sygnały trwają dłużej niż 2 tygodnie.",
    wskazowki: ["Nawrót to nie porażka. To sygnał, by sięgnąć po narzędzia, które już znasz."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Tytuł", h: "np. „Mój plan – wersja z grudnia”" },
    { id: "sygnaly", t: "area", l: "Moje wczesne sygnały ostrzegawcze", c: "kr" },
    { id: "wyzwalacze", t: "area", l: "Sytuacje, które zwykle uruchamiają schemat" },
    { id: "pomaga", t: "area", l: "Co mi pomaga (ćwiczenia, działania)", c: "zd" },
    { id: "osoby", t: "area", l: "Kto może mnie wesprzeć i jak go poprosić", c: "zd" },
    { id: "konsultacja", t: "area", l: "Kiedy wracam na konsultację" },
    { id: "zdanie", t: "area", l: "Zdanie od Zdrowego Dorosłego na taki dzień", c: "zd" }
  ] },

/* ═════════════ PARY ═════════════ */
{ id: "cykl-para", etap: 5, tytul: "Nasz cykl trybów", krotko: "Mapa naszego powtarzającego się „tańca”: co uruchamia mnie, co partnera i jak się nakręcamy.", czas: "20 min", kiedy: "raz, po lekcji o terapii par (każde z partnerów osobno)", karta: true,
  opis: {
    cel: "W parze tryby jednej osoby uruchamiają tryby drugiej. Zobaczenie całego cyklu pozwala potraktować go jako wspólnego przeciwnika, a nie szukać winnego.",
    kiedy: "Każde z partnerów wypełnia osobno, o sobie. Porównajcie mapy na sesji.",
    kroki: ["Opisz typową sytuację, od której zaczyna się kłótnia.", "Zapisz, co wtedy czujesz pod spodem (Dziecko) i czego potrzebujesz.", "Zapisz, co robisz na zewnątrz (tryb ochronny lub atakujący).", "Zapisz, jak to widzi i czuje partner(ka): co robi w odpowiedzi.", "Zapisz, jak to dalej nakręca Ciebie.", "Zapisz, gdzie Zdrowy Dorosły mógłby przerwać cykl."],
    przyklad: "Sytuacja: partner wraca i siada z telefonem. Pod spodem: samotność, potrzeba bliskości. Na zewnątrz: krytykuję („Ciebie nic nie obchodzi”). Partner: wycofuje się, milknie. To mnie nakręca: krzyczę głośniej. Wyjście: „Brakuje mi ciebie, posiedzisz ze mną 10 minut?”.",
    wskazowki: ["Opisuj partnera życzliwie, tak jak opisałby to bezstronny obserwator."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Tytuł", h: "np. „Nasz wieczorny cykl”" },
    { id: "start", t: "area", l: "Typowa sytuacja na początek" },
    { id: "pod", t: "area", l: "Co czuję pod spodem i czego potrzebuję?", c: "dz" },
    { id: "zewnatrz", t: "area", l: "Co robię na zewnątrz?", c: "rs" },
    { id: "partner", t: "area", l: "Co robi partner(ka) w odpowiedzi?" },
    { id: "nakreca", t: "area", l: "Jak to mnie dalej nakręca?", c: "kr" },
    { id: "wyjscie", t: "area", l: "Gdzie Zdrowy Dorosły może przerwać cykl?", c: "zd" }
  ] },

{ id: "gora-lodowa", etap: 5, tytul: "Góra lodowa", krotko: "Co było widać w kłótni, a co było pod spodem.", czas: "10 min", kiedy: "po kłótni, gdy emocje opadną",
  opis: {
    cel: "W kłótni widać tylko czubek góry lodowej: złość, krzyk, chłód albo wycofanie. Pod spodem są emocje Wrażliwego Dziecka i potrzeba. Ćwiczenie pomaga mówić z podstawy góry, a nie z czubka.",
    kiedy: "Po kłótni, gdy emocje opadną. Każde z partnerów osobno, o sobie.",
    kroki: ["Opisz sytuację.", "Zapisz, co było widać na zewnątrz (Twoje zachowanie).", "Nazwij emocję na wierzchu.", "Zapytaj, co było pod spodem: smutek, lęk, wstyd, poczucie odrzucenia? Pamiętaj, że czasem na wierzchu jest smutek, a pod nim złość.", "Nazwij swój tryb i potrzebę.", "Ułóż komunikat: „Kiedy…, na wierzchu czuję…, ale pod spodem jest… Potrzebuję…”."],
    przyklad: "Na wierzchu: złość, podniesiony głos. Pod spodem: lęk, że nie jestem ważny. Potrzeba: bliskość. „Kiedy nie odpisujesz cały dzień, na wierzchu czuję złość, ale pod spodem boję się, że nie jestem dla ciebie ważny. Potrzebuję jednej krótkiej wiadomości”.",
    wskazowki: ["Nie oceniaj partnera, skup się na swojej górze lodowej."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Sytuacja" },
    { id: "widac", t: "area", l: "Co było widać na zewnątrz?" },
    { id: "wierzch", t: "chips", l: "Emocja na wierzchu", o: L.emocje, c: "kr" },
    { id: "pod", t: "chips", l: "Emocje pod spodem", o: L.emocje, c: "dz" },
    { id: "tryb", t: "chips", l: "Mój tryb", o: L.tryby, inne: true },
    { id: "potrzeba", t: "chips", l: "Moja potrzeba", o: L.potrzeby },
    { id: "komunikat", t: "area", l: "Jak to powiem partnerowi?", h: "„Kiedy…, na wierzchu czuję…, ale pod spodem jest…. Potrzebuję…”", c: "zd" }
  ],
  podsumowanie: es => [`Na wierzchu: ${topN(es, "wierzch") || "–"}; pod spodem: ${topN(es, "pod") || "–"}`] },

{ id: "przerwa", etap: 5, tytul: "Przerwa w kłótni", krotko: "Jak poszła umówiona przerwa i powrót do rozmowy.", czas: "3 min", kiedy: "po każdej przerwie",
  opis: {
    cel: "Gdy cykl się rozkręci, rozmowa rzadko pomaga. Umówiona przerwa pozwala obojgu wrócić do okna tolerancji. Dziennik pokazuje, co działa, i pomaga dopracować zasady.",
    kiedy: "Po każdej przerwie.",
    kroki: ["Sygnał: umówione słowo lub gest. Może go użyć każde z Was.", "Rozejście się na umówiony czas (zwykle 20–30 minut), bez kończenia zdania i trzaskania drzwiami.", "STOP w samotności: oddech, ciało, tryb, potrzeba. Bez układania argumentów.", "Powrót o umówionej porze. Zaczyna osoba, która poprosiła o przerwę.", "Zapisz, jak poszło."],
    przyklad: "Sygnały: podniesiony głos, gorąco. Ja poprosiłem. Napięcie 8. 25 min. Zauważyłem Rozzłoszczone Dziecko, potrzebę szacunku. Wróciliśmy spokojnie. Pomogło: spacer wokół bloku.",
    wskazowki: ["Przerwa to nie ucieczka. Różni się od wycofania tym, że jest umówiona i kończy się powrotem."]
  },
  pola: [
    { id: "sygnaly", t: "area", l: "Jakie wczesne sygnały zauważyłem(-am)?" },
    { id: "kto", t: "choice", l: "Kto poprosił o przerwę?", o: ["ja", "partner(ka)", "oboje"] },
    { id: "poziom", t: "scale", l: "Napięcie przy przerwie", lo: "spokój", hi: "bardzo silne" },
    { id: "minuty", t: "num", l: "Ile trwała przerwa?", jedn: "min" },
    { id: "stop", t: "area", l: "Co zauważyłem(-am) podczas STOP?", h: "tryb, emocja, potrzeba" },
    { id: "powrot", t: "choice", l: "Czy wróciliśmy do rozmowy?", o: ["tak, spokojnie", "tak, ale było trudno", "nie"] },
    { id: "pomoglo", t: "area", l: "Co pomogło? Co zmienić?", c: "zd" }
  ],
  podsumowanie: es => [`Przerwy: ${es.length}, powrót do rozmowy: ${es.filter(e => (e.data.powrot || "").startsWith("tak")).length}`, `Średnie napięcie: ${avg(es.map(e => e.data.poziom)) ?? "–"}/10`] },

{ id: "rozmowa", etap: 5, tytul: "Rozmowa partnerska", krotko: "Przygotowanie i podsumowanie umówionej rozmowy o jednej sprawie.", czas: "10 min przed + 5 min po", kiedy: "raz w tygodniu, w umówionym czasie",
  opis: {
    cel: "Rozmowa partnerska ma zasady, które chronią przed wejściem w stary cykl: mówiący mówi o sobie, słuchający słucha i powtarza, potem zamiana ról. Przygotowanie pomaga mówić o potrzebach, a nie o winach.",
    kiedy: "Raz w tygodniu, w spokojnym, umówionym czasie (nie w trakcie kłótni). 20–30 minut.",
    kroki: ["Przed: wybierz jedną sprawę.", "Przygotuj komunikat „ja”: „Kiedy…, czuję…, potrzebuję… Czy możesz…?”.", "W trakcie, jako mówiący: krótko, o sobie, bez „zawsze” i „nigdy”.", "W trakcie, jako słuchający: nie przerywaj, nie broń się, powtórz własnymi słowami („Czy dobrze rozumiem, że…?”), doceń uczucia partnera.", "Zamieńcie się rolami. Rozwiązań szukajcie dopiero, gdy oboje czujecie się wysłuchani.", "Po: zapisz, co usłyszałeś(-aś) i co ustaliliście."],
    przyklad: "Sprawa: weekendy. „Kiedy w weekendy oboje pracujemy, czuję samotność. Potrzebuję czasu we dwoje. Czy możemy zarezerwować sobotnie popołudnie?” Usłyszałam: on też tęskni, ale boi się zaległości. Ustalenie: sobota od 15:00 bez pracy.",
    wskazowki: ["Na początku rozmowa może wydawać się sztuczna. To jak nauka tańca: najpierw kroki, potem płynność."]
  },
  pola: [
    { id: "sprawa", t: "text", l: "Sprawa, o której chcę porozmawiać" },
    { id: "komunikat", t: "area", l: "Mój komunikat „ja”", h: "„Kiedy…, czuję…, potrzebuję… Czy możesz…?”", c: "zd" },
    { id: "uslyszalem", t: "area", l: "Co usłyszałem(-am) od partnera(-ki)?" },
    { id: "ustalenia", t: "area", l: "Co ustaliliśmy?", c: "zd" },
    { id: "wysluchanie", t: "scale", l: "Na ile czułem(-am) się wysłuchany(-a)?", lo: "wcale", hi: "w pełni" }
  ],
  podsumowanie: es => [`Rozmowy: ${es.length}, średnie poczucie wysłuchania: ${avg(es.map(e => e.data.wysluchanie)) ?? "–"}/10`] }
];
