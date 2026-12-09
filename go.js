// Weiterleitung mit Anker (erzeugt von scripts/lib/legacy-stubs.mjs, nicht von Hand ändern).
// Ziel aus dem meta refresh der Seite, alte Anker → neue Anker; ohne JavaScript greift der meta refresh.
(function () {
  var anchors = {"/datenschutz":{"toc-title":"inhaltsverzeichnis","die-app-verarbeitung-nur-auf-deinem-geraet":"die-app-verarbeitung-auf-deinem-geraet","hosting-bei-github-pages":"hosting-und-domain","keine-cookies-keine-fremden-inhalte":"funktionen-der-website"},"/en/privacy":{"the-app-processing-on-your-device-only":"the-app-processing-on-your-device","hosting-on-github-pages":"hosting-and-domain","no-cookies-no-third-party-content":"website-features"},"/impressum":{"english":"english-summary"}};
  var meta = document.querySelector('meta[http-equiv="refresh"]');
  var match = meta && /url=(\S+)/i.exec(meta.getAttribute('content'));
  if (!match) return;
  var target = match[1].split('#')[0];
  var path = target.replace(/^https:\/\/[^/]+/, '') || '/';
  var hash = location.hash.slice(1);
  try { hash = decodeURIComponent(hash); } catch (e) {}
  var map = anchors[path] || {};
  if (hash && Object.prototype.hasOwnProperty.call(map, hash)) hash = map[hash];
  location.replace(target + (hash ? '#' + encodeURIComponent(hash) : ''));
})();
