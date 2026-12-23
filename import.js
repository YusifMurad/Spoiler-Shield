// CSV'deki tırnaklı alanları (virgül içeren film adları) doğru ayırır.
function parseCSV(t) {
  const rows = [];
  let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c !== '"') f += c; else if (t[i + 1] === '"') { f += '"'; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n") { row.push(f.replace(/\r$/, "")); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
let lang = self.SK_LANG;
const T = (tr, en) => lang === "en" ? en : tr;
chrome.storage.local.get({ lang }, s => {
  lang = s.lang;
  document.querySelector("#help").textContent = T("Letterboxd → Settings → Data → Export your data. Zip’i aç ve watched.csv dosyasını seç.", "Letterboxd → Settings → Data → Export your data. Unzip it and choose watched.csv.");
});
document.querySelector("#file").onchange = async e => {
  const file = e.target.files[0], out = document.querySelector("#status");
  if (!file) return;
  if (/watchlist/i.test(file.name)) return out.textContent = T("Bu izleme listen (henüz izlemediklerin). watched.csv dosyasını seç.", "That is your watchlist (unwatched). Choose watched.csv.");
  const [head, ...rows] = parseCSV((await file.text()).replace(/^\uFEFF/, ""));
  const col = head.indexOf("Name");
  if (col < 0) return out.textContent = T("Bu dosyada “Name” sütunu yok. watched.csv dosyasını seç.", "No “Name” column. Choose watched.csv.");
  const lb = [...new Set(rows.map(r => r[col]).filter(Boolean))];
  chrome.storage.local.set({ lb }, () => out.textContent = T(`${lb.length} film eklendi. Açık sekmeleri yenile.`, `${lb.length} films added. Reload your tabs.`));
};
