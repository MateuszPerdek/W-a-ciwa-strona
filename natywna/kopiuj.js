/* Kopiuje wersję internetową (folder nadrzędny) do www/, z której Capacitor buduje aplikację.
   Jedno źródło treści: zmieniasz pliki w głównym folderze, a potem uruchamiasz „npm run sync”. */
const fs = require("fs"), path = require("path");
const src = path.resolve(__dirname, ".."), dst = path.resolve(__dirname, "www");
const items = ["index.html", "styles.css", "manifest.webmanifest", "polityka-prywatnosci.html", "js", "icons"];
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
for (const it of items) fs.cpSync(path.join(src, it), path.join(dst, it), { recursive: true });
/* W aplikacji natywnej service worker nie jest potrzebny. */
console.log("Skopiowano wersję internetową do www/");
