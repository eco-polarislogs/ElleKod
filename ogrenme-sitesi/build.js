/* elle-kod.html dosyasından tam bir HTML belgesi (index.html) üretir.
   elle-kod.html, Claude Artifact için yazılmıştır ve <!doctype>, <html>, <head> içermez.
   GitHub Pages ya da dosyaya çift tıklayarak açmak için bu betiği çalıştır:
     node ogrenme-sitesi/build.js
   Bağımlılık yoktur; sadece Node.js gerekir. */
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const src = fs.readFileSync(path.join(dir, 'elle-kod.html'), 'utf8');

const split = src.indexOf('<div class="wrap">');
if (split < 0) throw new Error('elle-kod.html içinde <div class="wrap"> bulunamadı.');
const head = src.slice(0, split).trim();
const body = src.slice(split).trim();

// Artifact ortamının kendiliğinden eklediği temel ayarlar (sıfırlama ve güvenli alan boşlukları).
const reset = `<style>
:root { padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px); }
body { margin: 0; font: 14px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; }
img { max-width: 100%; }
[hidden] { display: none !important; }
</style>`;

const out = `<!doctype html>
<!-- Bu dosya build.js tarafından elle-kod.html'den üretilir. Elle düzenleme; elle-kod.html'i düzenleyip build.js'i çalıştır. -->
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Spring Boot ve React Native'i elle yazarak öğreten Duolingo tarzı öğrenme patikası.">
${reset}
${head}
</head>
<body>
${body}
</body>
</html>
`;

fs.writeFileSync(path.join(dir, 'index.html'), out);
console.log('index.html üretildi (' + Math.round(out.length / 1024) + ' KB).');
