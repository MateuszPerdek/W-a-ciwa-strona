/* Moja Mapa – fragment maila z pracami domowymi.
   Wklej ten plik do projektu Google Apps Script, który wysyła maile do pacjentów,
   i wywołaj mojaMapaBlok(["kolo","tryby-krytyk"]) przy tworzeniu wiadomości.
   Plik jest generowany automatycznie: node integracja/generuj-katalog.js ADRES */

var MOJA_MAPA_ADRES = "https://mateuszperdek.github.io/W-a-ciwa-strona/";
var MOJA_MAPA_KATALOG = {"cele":{"t":"Moje cele w terapii","typ":"ćwiczenie"},"cele-postep":{"t":"Postęp w celach","typ":"ćwiczenie"},"bdi":{"t":"Mój wynik BDI-II","typ":"ćwiczenie"},"mysli":{"t":"Dziennik myśli automatycznych","typ":"ćwiczenie"},"pauza":{"t":"Pauza: emocja i potrzeba","typ":"ćwiczenie"},"potrzeby-tydzien":{"t":"Tygodniowe koło potrzeb","typ":"ćwiczenie"},"historia":{"t":"Moja historia potrzeb","typ":"ćwiczenie"},"czas":{"t":"Czas dla siebie","typ":"ćwiczenie"},"kontakty":{"t":"Kontakty z ludźmi","typ":"ćwiczenie"},"tryby-krytyk":{"t":"Dziennik trybów: Krytyk","typ":"ćwiczenie"},"tryby-dziecko":{"t":"Dziennik trybów: Dziecko","typ":"ćwiczenie"},"tryby-ochrona":{"t":"Dziennik trybów: tryby ochronne","typ":"ćwiczenie"},"tryby-zd":{"t":"Dziennik trybów: Zdrowy Dorosły","typ":"ćwiczenie"},"niechce":{"t":"Od „nie chcę” do „chcę”","typ":"ćwiczenie"},"kolo":{"t":"Koło Świadomości","typ":"ćwiczenie"},"pdt":{"t":"Poznawczy Dziennik Trybów","typ":"ćwiczenie"},"moje-tryby":{"t":"Moja mapa trybów","typ":"ćwiczenie"},"karta":{"t":"Karta przypominająca","typ":"ćwiczenie"},"zasoby":{"t":"Zasoby Zdrowego Dorosłego","typ":"ćwiczenie"},"zd-obraz":{"t":"Mój Zdrowy Dorosły w obrazie","typ":"ćwiczenie"},"zd-codziennie":{"t":"Codzienne wzmacnianie Zdrowego Dorosłego","typ":"ćwiczenie"},"zd-3zdania":{"t":"Zdrowy Dorosły w trzech zdaniach","typ":"ćwiczenie"},"krytyk":{"t":"Karta: granica dla Krytyka","typ":"ćwiczenie"},"dowody":{"t":"Dziennik dowodów","typ":"ćwiczenie"},"zyski":{"t":"Zyski i koszty trybu","typ":"ćwiczenie"},"listy":{"t":"List, którego nie wyślę","typ":"ćwiczenie"},"troska":{"t":"Codzienny gest troski","typ":"ćwiczenie"},"bezpieczne":{"t":"Bezpieczne miejsce","typ":"ćwiczenie"},"interpretacja":{"t":"STOP: zmień interpretację","typ":"ćwiczenie"},"zlosc":{"t":"Termometr złości","typ":"ćwiczenie"},"liscie":{"t":"Liście na strumieniu","typ":"ćwiczenie"},"stop-act":{"t":"STOP: chwila wolności","typ":"ćwiczenie"},"ugruntowanie":{"t":"Powrót do tu i teraz","typ":"ćwiczenie"},"eksperyment":{"t":"Eksperyment behawioralny","typ":"ćwiczenie"},"asertywnosc":{"t":"Wyrażam potrzebę","typ":"ćwiczenie"},"wartosci":{"t":"Mały krok w stronę wartości","typ":"ćwiczenie"},"radosc":{"t":"Dziennik Szczęśliwego Dziecka","typ":"ćwiczenie"},"dobre":{"t":"Dobre chwile i to, co zrobione","typ":"ćwiczenie"},"plan":{"t":"Mój plan na trudniejsze dni","typ":"ćwiczenie"},"cykl-para":{"t":"Nasz cykl trybów","typ":"ćwiczenie"},"gora-lodowa":{"t":"Góra lodowa","typ":"ćwiczenie"},"przerwa":{"t":"Przerwa w kłótni","typ":"ćwiczenie"},"rozmowa":{"t":"Rozmowa partnerska","typ":"ćwiczenie"},"sen-dziennik":{"t":"Dzienniczek snu","typ":"ćwiczenie"},"sen-bilans":{"t":"Bilans: co daje mi noc","typ":"ćwiczenie"},"sen-plan":{"t":"Mój plan snu","typ":"ćwiczenie"},"sen-krok":{"t":"Krok przesunięcia snu","typ":"ćwiczenie"},"sen-ladowanie":{"t":"Wyjście z hiperfokusu","typ":"ćwiczenie"},"sen-notatka":{"t":"Notatka zatrzymania","typ":"ćwiczenie"},"sen-rytual":{"t":"Rytuał „Koniec dnia”","typ":"ćwiczenie"},"sen-jesli":{"t":"Moje plany „jeśli–to”","typ":"ćwiczenie"},"sen-eksperyment":{"t":"Eksperyment: dwa tygodnie wyspania","typ":"ćwiczenie"},"sen-umowa":{"t":"Nasza umowa snu","typ":"ćwiczenie"},"sen-trudne":{"t":"Plan na trudne noce","typ":"ćwiczenie"},"l1-1":{"t":"Czym jest terapia schematów?","typ":"lekcja"},"l1-6":{"t":"Relacja z terapeutą","typ":"lekcja"},"l1-2":{"t":"Twoje potrzeby emocjonalne","typ":"lekcja"},"l1-3":{"t":"Emocje jako sygnały","typ":"lekcja"},"l1-4":{"t":"Myśli automatyczne","typ":"lekcja"},"l1-5":{"t":"Jak pracować z ćwiczeniami między sesjami","typ":"lekcja"},"l2-1":{"t":"Skąd się biorą schematy?","typ":"lekcja"},"l2-2":{"t":"Osiemnaście schematów","typ":"lekcja"},"l2-3":{"t":"Jak radzimy sobie ze schematem","typ":"lekcja"},"l2-4":{"t":"Schematy w relacjach","typ":"lekcja"},"l3-1":{"t":"Czym jest tryb?","typ":"lekcja"},"l3-2":{"t":"Tryby dziecięce","typ":"lekcja"},"l3-3":{"t":"Krytyk","typ":"lekcja"},"l3-4":{"t":"Tryby radzenia sobie","typ":"lekcja"},"l3-5":{"t":"Zdrowy Dorosły","typ":"lekcja"},"l3-6":{"t":"Błędne koło trybów","typ":"lekcja"},"l3-7":{"t":"Kiedy nic nie czuję: Odłączony Obrońca","typ":"lekcja"},"l4-1":{"t":"Trzy pułapki interpretacji","typ":"lekcja"},"l4-2":{"t":"Uważność: powrót do teraz","typ":"lekcja"},"l4-3":{"t":"Dystans do myśli: liście na strumieniu","typ":"lekcja"},"l4-4":{"t":"STOP: przestrzeń między bodźcem a reakcją","typ":"lekcja"},"l4-5":{"t":"Okno tolerancji i powrót do tu i teraz","typ":"lekcja"},"l4-6":{"t":"Złość: sygnał, nie wróg","typ":"lekcja"},"l4-7":{"t":"Życzliwość wobec siebie","typ":"lekcja"},"l5-1":{"t":"Granice dla Krytyka","typ":"lekcja"},"l5-2":{"t":"Troska o Wrażliwe Dziecko","typ":"lekcja"},"l5-3":{"t":"Praca w wyobraźni i na krzesłach","typ":"lekcja"},"l5-6":{"t":"Eksperymenty: sprawdzam schemat w praktyce","typ":"lekcja"},"l5-7":{"t":"Asertywność: mówię, czego potrzebuję","typ":"lekcja"},"l5-4":{"t":"Wartości i małe kroki","typ":"lekcja"},"l5-5":{"t":"Utrwalanie zmian i trudniejsze dni","typ":"lekcja"},"p-1":{"t":"Terapia schematów dla par","typ":"lekcja"},"p-2":{"t":"Jak przerwać cykl kłótni","typ":"lekcja"},"p-3":{"t":"Góra lodowa: co jest pod złością","typ":"lekcja"},"p-4":{"t":"Rozmowa partnerska","typ":"lekcja"},"sn-1":{"t":"Dlaczego jestem niewyspany(-a), choć odsypiam?","typ":"lekcja"},"sn-2":{"t":"Błędne koło późnych nocy","typ":"lekcja"},"sn-3":{"t":"Kotwica i małe kroki","typ":"lekcja"},"sn-4":{"t":"Lądowanie: jak skończyć dzień na czas","typ":"lekcja"},"sn-5":{"t":"Sen we dwoje i trudne noce","typ":"lekcja"},"s-1":{"t":"Słowniczek pojęć","typ":"lekcja"}};
var MOJA_MAPA_ALIASY = {"abc":"mysli","emocja-potrzeba":"niechce","tryby":"tryby-dziecko","karta-zd":"karta","stop-dziecko":"stop-act"};

/**
 * @param {string[]} ids  identyfikatory ćwiczeń i lekcji (kolumna "id" z katalog.csv)
 * @return {{text:string, html:string, link:string, kod:string}}
 */
function mojaMapaBlok(ids) {
  ids = (ids || []).map(function (i) { i = String(i).trim(); return MOJA_MAPA_ALIASY[i] || i; })
                   .filter(function (i) { return MOJA_MAPA_KATALOG[i]; });
  var kod = ids.join(",");
  var link = MOJA_MAPA_ADRES + (ids.length ? "?zadania=" + kod : "");
  var lista = ids.map(function (i) { var k = MOJA_MAPA_KATALOG[i]; return k.t + " (" + k.typ + ")"; });
  var instr1 = "Jeśli masz już Moją Mapę na ekranie głównym telefonu, skopiuj kod poniżej i na ekranie Start dotknij „Wklej kod zadań”.";
  var instr2 = "Pierwszy raz? Otwórz link w Safari (iPhone) lub Chrome (Android) i dodaj aplikację do ekranu głównego: iPhone – Udostępnij → Do ekranu początkowego; Android – menu ⋮ → Zainstaluj aplikację. Potem korzystaj już tylko z ikony.";
  var instr3 = "Wpisy zapisują się wyłącznie w Twoim telefonie. Przed sesją wyślij mi raport: zakładka Raport → Wyślij raport.";
  var text = ["Ćwiczenia na ten tydzień w aplikacji Moja Mapa:"]
    .concat(lista.map(function (l) { return "• " + l; }))
    .concat(["", "Otwórz: " + link, "", instr1, kod, "", instr2, instr3]).join("\n");
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
  var html =
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#3B2A36;background:#F3EEE8;border-radius:16px;padding:20px;max-width:560px">' +
    '<div style="font-family:Georgia,serif;font-size:20px;color:#45303F;margin-bottom:8px">Ćwiczenia na ten tydzień</div>' +
    '<ul style="margin:0 0 14px;padding-left:20px">' + lista.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
    '<a href="' + link + '" style="display:inline-block;background:#45303F;color:#F7F1EA;text-decoration:none;padding:12px 20px;border-radius:12px;font-weight:bold">Otwórz Moją Mapę</a>' +
    '<p style="font-size:14px;margin:16px 0 6px">' + esc(instr1) + "</p>" +
    '<div style="font-family:monospace;font-size:16px;background:#fff;border:1px solid #E5DBD3;border-radius:10px;padding:10px 12px;display:inline-block">' + esc(kod) + "</div>" +
    '<p style="font-size:13px;color:#7C6D74;margin:14px 0 0">' + esc(instr2) + "<br>" + esc(instr3) + "</p></div>";
  return { text: text, html: html, link: link, kod: kod };
}

/* Przykład użycia z GmailApp:
function wyslijPrzyklad() {
  var b = mojaMapaBlok(["kolo", "tryby-krytyk", "l3-3"]);
  GmailApp.sendEmail("pacjent@example.com", "Prace domowe po sesji", "Dzień dobry,\n\n" + b.text, {
    htmlBody: "<p>Dzień dobry,</p>" + b.html
  });
}
*/
