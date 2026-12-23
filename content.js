(() => {
  const BUILTIN = {
    got: ["Game of Thrones","taht oyunları","trono di spade","house of the dragon","a knight of the seven kingdoms","westeros","daenerys","targaryen","jon snow","lannister","tyrion","cersei","arya stark","sansa stark","winterfell"],
    bb: ["Breaking Bad","better call saul","walter white","jesse pinkman","saul goodman","el camino"]
  };
  if (window !== top && (innerWidth < 300 || innerHeight < 200)) return; // küçük reklam çerçeveleri
  // Hafızadan derlenen popüler yapımlar; tam liste titles.js'ten gelir.
  const TEK = "Mentalist|Westworld|Dexter|Sopranos|Severance|Ozark|Sherlock|Mindhunter|Narcos|Yellowjackets|Seinfeld|Fleabag|Dahmer|Outlander|Andor|Inception|Interstellar|Se7en|Oldboy|Amelie|Memento";
  const LISTE = "Better Call Saul|Prison Break|Stranger Things|The Walking Dead|The Last of Us|Peaky Blinders|Money Heist|La Casa de Papel|Squid Game|True Detective|Mad Men|Six Feet Under|Twin Peaks|Black Mirror|Sons of Anarchy|The Big Bang Theory|How I Met Your Mother|Modern Family|Grey's Anatomy|Mr. Robot|House of Cards|The Witcher|The Mandalorian|Attack on Titan|Death Note|Fullmetal Alchemist|One Piece|Hunter x Hunter|Jujutsu Kaisen|Demon Slayer|Cowboy Bebop|Rick and Morty|BoJack Horseman|Gravity Falls|The Last Airbender|Criminal Minds|Person of Interest|Doctor Who|Downton Abbey|Ted Lasso|White Lotus|Band of Brothers|The Handmaid's Tale|Orange Is the New Black|Sex Education|How to Get Away with Murder|Leyla ile Mecnun|Behzat Ç|Kurtlar Vadisi|Shawshank Redemption|The Godfather|The Dark Knight|Pulp Fiction|Fight Club|Forrest Gump|The Matrix|Goodfellas|The Green Mile|Saving Private Ryan|The Departed|Silence of the Lambs|Schindler's List|Django Unchained|Inglourious Basterds|Shutter Island|The Sixth Sense|Blade Runner|Star Wars|Harry Potter|Avengers|Infinity War|Spider Verse|Toy Story|Toy Story 5|Spider-Man|Spider-Man: Brand New Day|Avengers: Doomsday|Dune: Part Three|The Odyssey|Project Hail Mary|The Lion King|Back to the Future|The Usual Suspects|American History X|The Truman Show|Eternal Sunshine of the Spotless Mind|The Wolf of Wall Street|Good Will Hunting|Dead Poets Society|No Country for Old Men|Mad Max Fury Road|La La Land|Knives Out|Everything Everywhere All at Once|Top Gun Maverick|John Wick|Kill Bill|The Intouchables|Spirited Away|Pirates of the Caribbean|Jurassic Park|Die Hard|Dark|Lost|Friends|Suits|House|Fargo|Supernatural|Vikings|Shameless|Arcane|Hannibal|Succession|Euphoria|Barry|Lucifer|Shogun|Fallout|Invincible|Silo|Chernobyl|Ezel|Şahsiyet|Parasite|Whiplash|Gladiator|Prestige|Joker|Coco|Dune|Oppenheimer";
  const SIK = "The Office|The Boys|The Bear|The Wire|The Crown|This Is Us|The Good Place|Lie to Me|White Collar|Gone Girl|Your Name|The Pianist|The Terminator|The Social Network|There Will Be Blood|The Hunger Games|Endgame";
  const DEFAULTS = { shows: ["got","bb"], custom: [], watched: ["Lord of the Rings","The Hobbit","Yüzüklerin Efendisi","Hobbit"], deaths: true, noReels: false, comments: true, thumbs: false, lb: [], lang: self.SK_LANG, count: 0 };
  const CARDS = {
    "youtube.com": "ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer,yt-lockup-view-model,ytm-shorts-lockup-view-model,ytd-comment-thread-renderer,.ytp-videowall-still,.ytp-ce-element,ytd-miniplayer,ytd-playlist-panel-video-renderer,ytd-notification-renderer,ytd-macro-markers-list-item-renderer,ytd-playlist-renderer,ytd-radio-renderer,ytd-movie-renderer,ytd-channel-renderer,ytd-universal-watch-card-renderer,ytd-backstage-post-thread-renderer,.ytp-tooltip,.ytp-chapter-container,yt-suggestion-component,.sbsb_a li",
    "x.com": 'article[data-testid="tweet"],[data-testid="trend"]',
    "instagram.com": "article",
    "facebook.com": '[role="article"],[aria-posinset]',
    "threads.net": '[data-pressable-container="true"]',
    "threads.com": '[data-pressable-container="true"]',
    "reddit.com": "shreddit-post,shreddit-comment,article",
    "google.com": "div.MjjYud,#rhs,li[role=presentation]"
  };
  const host = location.hostname;
  const site = Object.keys(CARDS).find(s => host === s || host.endsWith("." + s));
  const cardSel = (site ? CARDS[site] : "p,li,h2,h3,h4,a,figure,blockquote") + ",[role=option]";
  const isReel = () => ["instagram.com","youtube.com","facebook.com"].includes(site) && /^\/(reels?|shorts)(\/|$)/.test(location.pathname);

  const root = document.documentElement;
  const style = document.createElement("style");
  style.textContent =
    "html.sk-bekle body{visibility:hidden!important}" +
    (site ? `:is(${cardSel}):not([data-sk="temiz"]){visibility:hidden!important}` : "") +
    'html:not(.sk-izin) :is([data-sk="spoiler"],[data-sk="spoiler"] *,[data-sk="bekle"],[data-sk="bekle"] *){visibility:hidden!important}' +
    'html.sk-reel video{visibility:hidden!important}html.sk-reel [data-sk="temiz"] video{visibility:visible!important}' +
    "#sk-perde{position:fixed;inset:0;z-index:2147483647;background:#0f1a33;color:#fff;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;padding:24px;font:600 22px/1.35 system-ui,sans-serif;text-align:center;visibility:visible!important}" +
    "#sk-perde::before{content:'';width:56px;height:64px;margin-bottom:8px;background:#fca311;clip-path:polygon(50% 0,100% 18%,95% 66%,78% 86%,50% 100%,22% 86%,5% 66%,0 18%)}" +
    "#sk-perde button{font:600 15px system-ui,sans-serif;width:min(280px,90%);padding:12px;border:1px solid #4a5a82;border-radius:8px;background:transparent;color:#fff;cursor:pointer;visibility:visible!important}" +
    "#sk-perde button:first-of-type{background:#fca311;border-color:#fca311;color:#14213d}#sk-perde button:hover{filter:brightness(1.2)}";
  root.classList.add("sk-bekle");
  root.classList.toggle("sk-reel", isReel());
  root.appendChild(style);

  const norm = s => (s || "").replace(/İ/g, "i").toLowerCase().replace(/ı/g, "i");
  const tokens = s => norm(s).match(/[\p{L}\p{N}]+/gu) || [];
  const key = s => tokens(s).join(" ").replace(/^the /, "");
  const decode = s => { try { return decodeURIComponent(s); } catch { return s; } };
  const CONTEXT = new Set(tokens("film filmi movie dizi dizisi series serie season sezon stagione episode bölüm episodio ending final finale spoiler sahne sahnesi scene scena fragman trailer"));
  const DEATH = / (death scene|death of|s death|dies|ölüm sahnesi|ölümü|öldüğü|ölecek|ending explained|sonu açiklandi|final sahnesi|plot twist|morte di|muore|finale spiegato) /;
  const strong = new Map(), weak = new Map();
  let settings, seen = [], seenSet = new Set(), lbSet = new Set(), maxLen = 1;
  const T = (tr, en) => settings.lang === "en" ? en : tr;
  // Elle yazılanlar seri olarak (ön ek), Letterboxd filmleri tam adla eşleşir.
  function isWatched(name) {
    const k = key(name);
    if (lbSet.has(k)) return true;
    let p = "";
    return k.split(" ").some(w => seenSet.has(p += (p ? " " : "") + w));
  }

  function add(names, mode) {
    if (names.some(isWatched)) return;
    for (const n of names) {
      const t = tokens(n);
      if (!t.length) continue;
      const s = t.join(" ");
      maxLen = Math.min(12, Math.max(maxLen, t.length));
      // "The X" adları "X" olarak da aranır (yalnızca dizi/film bağlamında).
      if (t.length === 2 && t[0] === "the" && t[1].length > 3) weak.set(t[1], names[0]);
      if (mode === "weak" || (t.length === 1 && !mode)) { if (s.length > 3) weak.set(s, names[0]); continue; }
      strong.set(s, names[0]);
      if (t.length > 1 && t.join("").length > 7) strong.set(t.join(""), names[0]); // #hashtag
    }
  }
  function build() {
    seen = settings.watched.map(key).filter(Boolean);
    seenSet = new Set(seen);
    lbSet = new Set(settings.lb.map(key).filter(Boolean));
    settings.shows.forEach(k => add(BUILTIN[k], true));
    settings.custom.forEach(n => add([n], true));
    add(["The Mentalist","Mentalist","Patrick Jane","Red John"], true);
    TEK.split("|").forEach(n => add([n], true));
    LISTE.split("|").forEach(n => add([n], false));
    SIK.split("|").forEach(n => add([n], "weak"));
    (self.SK_TITLES || []).forEach(g => add(g, false));
  }
  // Eşleşen yapımın adını döndürür (başlığın kendisini asla göstermez).
  function find(text) {
    const t = tokens(text);
    const context = t.some(w => CONTEXT.has(w));
    // İzlenmiş çok sözcüklü adlar maskelenir: "Avengers: Endgame" izlendiyse "Avengers" tetiklenmez.
    const m = t.slice(), spans = [];
    for (let i = 0; i < t.length; i++) {
      let p = t[i];
      for (let n = 1; n < 10 && i + n < t.length; n++) {
        p += " " + t[i + n];
        if (lbSet.has(p) || seenSet.has(p)) { spans.push([i, i + n]); m.fill("#", i, i + n + 1); }
      }
    }
    for (let i = 0; i < t.length; i++) {
      let p = "", hit = null; // en uzun eşleşme kazanır
      for (let n = 0; n < maxLen && i + n < t.length; n++) {
        p += (n ? " " : "") + t[i + n];
        if (spans.some(([a, b]) => i >= a && i + n <= b)) continue;
        if (strong.has(p)) hit = strong.get(p);
        else if (context && weak.has(p)) hit = weak.get(p);
      }
      if (hit) return hit;
    }
    const all = ` ${t.join(" ")} `;
    if (settings.deaths && !m.includes("#") && !t.some(w => w.length > 4 && lbSet.has(w)) && DEATH.test(all) && !seen.some(w => all.includes(` ${w} `))) return "death";
    return null;
  }

  function cardText(el) {
    let t = el.textContent || "";
    for (const n of [el, ...el.querySelectorAll("[alt],[title],[aria-label],a[href]")])
      for (const a of ["alt","title","aria-label","href"]) t += " " + (n.getAttribute(a) || "");
    return decode(t);
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const bump = () => chrome.storage.local.get({ count: 0 }, s => chrome.storage.local.set({ count: s.count + 1 }));
  const MENU = 'button[aria-label*="Diğer"],button[aria-label*="More"],button[aria-label*="İşlem"],button[aria-label*="Actions"],[data-testid="caret"],svg[aria-label="More"],svg[aria-label="More options"],svg[aria-label="Diğer"],svg[aria-label="Diğer seçenekler"],svg[aria-label="Daha fazla"],[aria-haspopup="menu"]';
  const NO = /not interested|ilgilenmiyorum|ilgimi çekmiyor|non mi interessa|hide post|gönderiyi gizle|show less|daha az göster/;
  const SOCIAL = ["youtube.com","x.com","instagram.com","facebook.com","threads.net","threads.com"];
  let queue = Promise.resolve();

  function notInterested(card) {
    queue = queue.then(async () => {
      let btn = card.querySelector(MENU);
      if (!btn) return false;
      btn = btn.closest("button,[role='button']") || btn.parentElement;
      btn.click();
      await sleep(600);
      const items = document.querySelectorAll('[role="menuitem"],[role="dialog"] button,[role="dialog"] [role="button"],ytd-menu-service-item-renderer,yt-list-item-view-model');
      const hit = [...items].find(i => NO.test((i.textContent || "").toLocaleLowerCase("tr")) || NO.test((i.textContent || "").toLowerCase()));
      if (hit) { (hit.querySelector("button,tp-yt-paper-item") || hit).click(); bump(); await sleep(500); return true; }
      else document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", keyCode: 27, bubbles: true }));
      return false;
    }).catch(() => false);
    return queue;
  }

  function curtain(msg, actions = []) {
    const old = document.getElementById("sk-perde");
    if (!msg) return old?.remove();
    if (old?.dataset.msg === msg) return;
    old?.remove();
    const el = document.createElement("div");
    el.id = "sk-perde";
    el.dataset.msg = el.textContent = msg;
    for (const [label, fn] of actions) {
      const b = document.createElement("button");
      b.textContent = label;
      b.onclick = fn;
      el.appendChild(b);
    }
    root.appendChild(el);
  }
  const back = () => [T("Geri dön", "Go back"), () => history.length > 1 ? history.back() : location.assign("about:blank")];
  const shut = () => [T("Hemen kapat", "Close now"), () => chrome.runtime.sendMessage("close-tab")];

  // ---- Reels / Shorts: kontrol edilmeden hiçbir video görünmez ve oynamaz ----
  const paused = new WeakSet(), since = new WeakMap(), opened = new WeakMap();
  let busy = false, reelEl = null;
  function box(v) {
    const short = v.closest("ytd-reel-video-renderer");
    if (short) return short;
    let el = v;
    while (el.parentElement && el.parentElement !== document.body && el.parentElement.offsetHeight <= innerHeight * 1.2 && el.parentElement.querySelectorAll("video").length === 1) el = el.parentElement;
    return el;
  }
  function hold(v) { if (!v.paused) { v.pause(); paused.add(v); } }
  document.addEventListener("play", e => {
    const v = e.target;
    if (blocked || v.closest('[data-sk="spoiler"]')) return v.pause();
    if (isReel() && !v.closest('[data-sk="temiz"]')) hold(v);
  }, true);

  async function skip(el, del) {
    busy = true;
    curtain(null);
    if (del) await notInterested(el);
    const next = document.querySelector("#navigation-button-down button");
    if (next) next.click();
    else [...document.querySelectorAll("video")].find(v => !el.contains(v) && el.compareDocumentPosition(v) & Node.DOCUMENT_POSITION_FOLLOWING)?.scrollIntoView({ block: "center" });
    await sleep(900);
    busy = false;
    scan();
  }

  function reels() {
    if (settings.noReels) {
      document.querySelectorAll("video").forEach(v => v.pause());
      return curtain(T("Reels ve Shorts kapalı.", "Reels and Shorts are off."), [back(), shut()]);
    }
    let current = null, best = Infinity;
    for (const v of document.querySelectorAll("video")) {
      const el = box(v), text = cardText(el), r = v.getBoundingClientRect();
      let s = since.get(el);
      if (!s || s.text !== text) since.set(el, s = { text, at: Date.now() });
      if (find(text) && opened.get(el) !== location.pathname) el.dataset.sk = "spoiler";
      else if (text.trim().length > 3 && Date.now() - s.at > 500) el.dataset.sk = "temiz";
      else { el.dataset.sk = "bekle"; timer ||= setTimeout(() => { timer = 0; scan(); }, 550); }
      if (el.dataset.sk !== "temiz") hold(v);
      else if (paused.delete(v)) v.play().catch(() => {});
      const d = Math.abs(r.top + r.height / 2 - innerHeight / 2);
      if (d < best) { best = d; current = el; }
    }
    if (busy) return;
    reelEl = current;
    const why = current?.dataset.sk === "spoiler" && find(cardText(current));
    if (!why) return curtain(null);
    curtain(`Spoiler: ${why}`, [back(),
      [T("Göster", "Show"), () => { opened.set(reelEl, location.pathname); curtain(null); scan(); }],
      [T("Geç", "Skip"), () => skip(reelEl, false)],
      [T("Sil (İlgilenmiyorum)", "Delete (Not interested)"), () => skip(reelEl, true)]]);
  }

  // ---- Normal sayfalar ve akışlar ----
  let blocked = null, allowed = null, oldTitle = "", lastUrl = location.href;
  function page() {
    if (!busy) {
      if (blocked && blocked.url !== location.href) blocked = null;
      if (!blocked && allowed !== location.href) {
        const head = site === "youtube.com" ? document.querySelector("ytd-watch-metadata h1") : site ? null : document.querySelector("h1");
        const why = find(`${document.title} ${decode(location.href)} ${head?.textContent || ""}`);
        if (why) { blocked = { url: location.href, why }; oldTitle = document.title; document.title = T("Engellendi", "Blocked"); }
      }
      if (!blocked) curtain(null);
      else {
        document.querySelectorAll("video,audio").forEach(v => v.pause());
        const why = blocked.why;
        const resume = () => { allowed = location.href; blocked = null; document.title = oldTitle; curtain(null); scan(); };
        const death = why === "death";
        const actions = [back(), [T("Devam et", "Continue"), resume]];
        if (!death) actions.push([T("Listeye ekle (izledim)", "Add to my list (watched)"), () => chrome.storage.local.set({ watched: [...settings.watched, why] }, () => location.reload())]);
        actions.push([T("Sayfayı kapat", "Close page"), shut()[1]]);
        curtain(`${T("Spoiler riski", "Spoiler risk")}: ${death ? T("ölüm veya final başlığı", "death or ending title") : why}`, actions);
      }
    }
    const open = allowed === location.href && !site;
    root.classList.toggle("sk-izin", open);
    if (open) return;
  }

  // Axtarış qutusuna "ad + spoiler" yazılan kimi (Enter-dən əvvəl) seçim ekranı çıxır.
  document.addEventListener("input", e => {
    const el = e.target;
    if (!settings || window !== top || blocked || allowed === location.href || !el.matches?.('input[type="search"],input[type="text"],input:not([type]),[name="q"],[name="search_query"],[role="combobox"]:not([contenteditable]),[role="searchbox"]:not([contenteditable])')) return;
    const v = el.value || "";
    const why = /spoiler|ending|final|ölüm|sonu/i.test(v) && find(v);
    if (why) { el.blur(); blocked = { url: location.href, why }; oldTitle = document.title; document.title = T("Engellendi", "Blocked"); scan(); }
  }, true);

  // Popup-dakı yoxlama: bu tabda işləyirmi və ad niyə açıqdır?
  if (window === top) chrome.runtime.onMessage.addListener((msg, sender, reply) => {
    if (!msg?.check || !settings) return;
    const q = key(msg.check).replace(/ /g, "");
    const same = n => key(n).replace(/ /g, "");
    reply({
      hit: find(msg.check + " film"),
      manual: settings.watched.filter(n => same(n) && q.startsWith(same(n))),
      lb: settings.lb.filter(n => same(n) === q)
    });
  });

  const cache = new WeakMap();
  let timer = 0;
  async function closeMini(el) {
    el.querySelector('.ytp-miniplayer-close-button,button[aria-label*="Close"],button[aria-label*="Kapat"]')?.click();
    await sleep(300);
    document.querySelector("yt-confirm-dialog-renderer #confirm-button button")?.click();
  }
  // Akıştaki spoiler kartı: nedenini yazar, kararı kullanıcıya bırakır.
  const NOBOX = "[role=option],ytd-comment-thread-renderer,ytd-miniplayer,.ytp-ce-element,.ytp-videowall-still,[data-testid='trend']";
  const idOf = el => el.querySelector("a[href]")?.getAttribute("href") || "";
  function panel(el, state, why) {
    let host = el.querySelector(":scope > sk-kart");
    if (!state) return host?.remove();
    if (!host) { host = document.createElement("sk-kart"); host.attachShadow({ mode: "open" }); el.appendChild(host); }
    if (host.skState === state + why) return;
    host.skState = state + why;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    host.style.cssText = "visibility:visible!important;position:absolute;z-index:2000;" + (state === "open" ? "top:6px;left:6px" : "top:0;right:0;bottom:0;left:0;display:flex");
    host.onclick = e => { e.preventDefault(); e.stopPropagation(); };
    const box = document.createElement("div");
    box.style.cssText = "flex:1;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:8px;padding:8px;border-radius:12px;font:600 14px system-ui;color:#fff;" + (state === "open" ? "" : "background:#14213d");
    const button = (label, fn) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.style.cssText = "font:600 13px system-ui;padding:8px 14px;border:0;border-radius:8px;background:#fca311;color:#14213d;cursor:pointer";
      b.onclick = e => { e.preventDefault(); e.stopPropagation(); fn(); };
      box.appendChild(b);
    };
    if (state !== "open") {
      const msg = document.createElement("div");
      msg.style.cssText = "width:100%;text-align:center";
      msg.textContent = state === "gone" ? T("Silindi", "Deleted") : `Spoiler: ${why === "death" ? T("ölüm veya final başlığı", "death or ending title") : why}`;
      box.appendChild(msg);
    }
    if (state === "hidden") {
      button(T("Göster", "Show"), () => {
        opened.set(el, idOf(el));
        el.setAttribute("data-sk-ac", "");
        [el, ...el.querySelectorAll('[data-sk="spoiler"]')].forEach(x => x.dataset.sk = "temiz");
        panel(el, "open", why);
      });
      button(T("Sil", "Delete"), async () => panel(el, await notInterested(el) ? null : "gone", why));
    } else if (state === "open") {
      button(T("Gizle", "Hide"), () => { el.removeAttribute("data-sk-ac"); el.dataset.sk = "spoiler"; panel(el, "hidden", why); });
    } else button(T("Geri al", "Undo"), () => panel(el, "hidden", why));
    host.shadowRoot.replaceChildren(box);
  }
  function check(el) {
    if (el.closest('[contenteditable="true"]')) return;
    const text = cardText(el);
    if (cache.get(el) === text) return;
    cache.set(el, text);
    const why = find(text);
    const up = el.closest("[data-sk-ac]");
    if (up && opened.get(up) !== idOf(up)) { up.removeAttribute("data-sk-ac"); panel(up, null); }
    if (why && !el.closest("[data-sk-ac]")) {
      el.dataset.sk = "spoiler";
      el.querySelectorAll("video").forEach(v => v.pause());
      if (el.matches("ytd-miniplayer")) closeMini(el);
      else if (site && !el.matches(NOBOX) && !el.parentElement?.closest('[data-sk="spoiler"]')) {
        el.querySelectorAll("sk-kart").forEach(h => h.parentElement !== el && h.remove());
        panel(el, "hidden", why);
      }
    } else {
      if (text.trim().length > 3) el.dataset.sk = "temiz"; else delete el.dataset.sk;
      if (!el.hasAttribute("data-sk-ac")) panel(el, null);
    }
  }
  const checkAll = () => { if (!isReel()) document.querySelectorAll(cardSel).forEach(check); };
  // Ekrana çizilmeden önce, bekletmeden: yalnızca değişen kartlar kontrol edilir.
  function onMutate(muts) {
    if (!settings || isReel() || (allowed === location.href && !site)) return scan();
    const found = new Set();
    for (const m of muts) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      for (let c = t?.closest(cardSel); c; c = c.parentElement?.closest(cardSel)) found.add(c);
      for (const n of m.addedNodes) if (n.nodeType === 1) {
        if (n.matches(cardSel)) found.add(n);
        n.querySelectorAll(cardSel).forEach(c => found.add(c));
      }
    }
    found.forEach(check);
    scan();
  }

  function scan() {
    if (!settings || !document.body) return;
    const reel = isReel();
    root.classList.toggle("sk-reel", reel);
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      checkAll();
      if (site === "youtube.com" && !reel) {
        root.classList.add("sk-bekle");
        setTimeout(() => { root.classList.remove("sk-bekle"); scan(); }, 900);
      }
    }
    if (reel) reels(); else page();
  }
  chrome.storage.local.get(DEFAULTS, s => {
    settings = s;
    build();
    if (site === "youtube.com") style.textContent +=
      (s.comments ? "ytd-comments{display:none!important}" : "") +
      (s.thumbs ? "ytd-thumbnail img,yt-thumbnail-view-model img,ytm-shorts-lockup-view-model img,.ytp-videowall-still-image,ytd-video-preview{visibility:hidden!important}" : "");
    const start = () => { checkAll(); scan(); root.classList.remove("sk-bekle"); };
    new MutationObserver(onMutate).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["href","alt","title","aria-label"] });
    addEventListener("scroll", scan, true);
    if (document.readyState === "loading") addEventListener("DOMContentLoaded", start);
    else start();
  });
})();
