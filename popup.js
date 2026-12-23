const $ = s => document.querySelector(s);
const boxes = [...document.querySelectorAll(".show")];
const FLAGS = ["auto", "deaths", "noReels", "comments", "thumbs"], LISTS = ["watched", "custom"];
let lang = SK_LANG;
const T = (tr, en) => lang === "en" ? en : tr;

chrome.storage.local.get({ shows: ["got","bb"], custom: [], watched: ["Lord of the Rings","The Hobbit","Yüzüklerin Efendisi","Hobbit"], lb: [], lang: SK_LANG, auto: true, deaths: true, noReels: false, comments: true, thumbs: false, count: 0 }, s => {
  lang = s.lang;
  $("#lang").value = lang;
  if (lang === "en") document.querySelectorAll("[data-en]").forEach(el => (el.tagName === "LABEL" ? el.firstChild : el).textContent = el.dataset.en + " ");
  boxes.forEach(b => b.checked = s.shows.includes(b.value));
  FLAGS.forEach(f => $("#" + f).checked = s[f]);
  LISTS.forEach(f => $("#" + f).value = s[f].join("\n"));
  $("#info").textContent = `IMDb: ${SK_TITLES.length || T("henüz yok", "not loaded")} · Letterboxd: ${s.lb.length} film · ${s.count} ${T("atlama", "skips")}`;
});

$("#save").onclick = () => {
  const data = { lang: $("#lang").value, shows: boxes.filter(b => b.checked).map(b => b.value) };
  FLAGS.forEach(f => data[f] = $("#" + f).checked);
  LISTS.forEach(f => data[f] = $("#" + f).value.split("\n").map(x => x.trim()).filter(Boolean));
  chrome.storage.local.set(data, () => location.reload());
};

$("#check").onchange = async () => {
  const name = $("#check").value.trim(), out = $("#result");
  if (!name) return out.textContent = "";
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const r = await chrome.tabs.sendMessage(tab.id, { check: name }, { frameId: 0 });
    if (r.manual.length) out.textContent = T("AÇIK: izlediklerim listende var: ", "ALLOWED: in your watched list: ") + r.manual.join(", ");
    else if (r.lb.length) out.textContent = T("AÇIK: Letterboxd listende var: ", "ALLOWED: in your Letterboxd list: ") + r.lb.join(", ");
    else out.textContent = r.hit ? T("ENGELLİ: ", "BLOCKED: ") + r.hit : T("Bu ad engel listesinde yok.", "This title is not on the block list.");
  } catch {
    out.textContent = T("Eklenti bu sekmede çalışmıyor. Sekmeyi yenile (F5).", "The extension is not running on this tab. Reload the tab (F5).");
  }
};
