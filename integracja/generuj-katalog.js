/* Tworzy katalog ćwiczeń i lekcji (katalog.json i katalog.csv) dla narzędzia wysyłającego prace domowe.
   Uruchom po każdej zmianie treści:  node integracja/generuj-katalog.js https://twoj-adres.github.io/moja-mapa/ */
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const base = (process.argv[2] || "https://ADRES-STRONY/").replace(/\/?$/, "/");
const src = ["js/content-lessons.js", "js/content-exercises.js"].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const ctx = new Function(src + "; return { ETAPY, ETAPY_CW, LEKCJE, CWICZENIA, ALIASY };")();
const rows = [
  ...ctx.CWICZENIA.map(c => ({ id: c.id, typ: "ćwiczenie", tytul: c.tytul, grupa: ctx.ETAPY_CW.find(e => e.id === c.etap).tytul, opis: c.krotko, link: `${base}?zadania=${c.id}` })),
  ...ctx.LEKCJE.map(l => ({ id: l.id, typ: "lekcja", tytul: l.tytul, grupa: ctx.ETAPY.find(e => e.id === l.etap).tytul, opis: l.opis, link: `${base}?zadania=${l.id}` }))
];
fs.writeFileSync(path.join(__dirname, "katalog.json"), JSON.stringify({ adres: base, aliasy: ctx.ALIASY, pozycje: rows }, null, 1));
const q = v => `"${String(v).replace(/"/g, '""')}"`;
fs.writeFileSync(path.join(__dirname, "katalog.csv"), "﻿" + ["id;typ;tytul;grupa;opis;link", ...rows.map(r => [r.id, r.typ, r.tytul, r.grupa, r.opis, r.link].map(q).join(";"))].join("\n"));
console.log(`Katalog: ${rows.length} pozycji → integracja/katalog.json i katalog.csv`);

/* Plik dla Google Apps Script (lub dowolnego JavaScriptu) z wbudowanym katalogiem */
const mapa = Object.fromEntries(rows.map(r => [r.id, { t: r.tytul, typ: r.typ }]));
const gs = `/* Moja Mapa – fragment maila z pracami domowymi.
   Wklej ten plik do projektu Google Apps Script, który wysyła maile do pacjentów,
   i wywołaj mojaMapaBlok(["kolo","tryby-krytyk"]) przy tworzeniu wiadomości.
   Plik jest generowany automatycznie: node integracja/generuj-katalog.js ADRES */

var MOJA_MAPA_ADRES = ${JSON.stringify(base)};
var MOJA_MAPA_KATALOG = ${JSON.stringify(mapa)};
var MOJA_MAPA_ALIASY = ${JSON.stringify(ctx.ALIASY)};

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
    .concat(["", "Otwórz: " + link, "", instr1, kod, "", instr2, instr3]).join("\\n");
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
  GmailApp.sendEmail("pacjent@example.com", "Prace domowe po sesji", "Dzień dobry,\\n\\n" + b.text, {
    htmlBody: "<p>Dzień dobry,</p>" + b.html
  });
}
*/
`;
fs.writeFileSync(path.join(__dirname, "mojamapa.gs"), gs);
console.log("Plik dla Apps Script → integracja/mojamapa.gs");
