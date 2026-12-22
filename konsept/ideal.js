/* insane 3.5 · İdeal variant (C Akış hibridi) · 2026-12-11
   Data: ../site/data.js (+ db.js). Data dəyişdirilmir. */
(() => {
  "use strict";

  /* ---------- Mikromətn: hamısı bir yerdə (ux-writer üçün) ---------- */
  const TXT = {
    title: "insane 3.5",
    nav: { home: "Keşfet", series: "Diziler", closet: "Dolabım", mood: "Moodboard", menu: "Menü", seriesMini: "Diziler" },
    types: { all: "Tümü", dizi: "Dizi", film: "Film", event: "Event", influencer: "Influencer" },
    typeEmpty: { dizi: "Henüz dizi görünümü yok", film: "Henüz film görünümü yok", event: "Henüz event görünümü yok", influencer: "Henüz influencer görünümü yok" },
    typeEmptyBody: "Bu bölüm yakında dolacak.",
    typesLabel: "İçerik türü",
    modeLabel: "Görünüm şekli", modeFeed: "Akış", modeGrid: "Izgara",
    searchLabel: "Ara", searchPh: "Görünüm, marka veya parça ara", searchClear: "Aramayı temizle",
    results: (n) => `${n} sonuç`,
    ep: (n) => `${n}. bölüm`, pieces: (n) => `${n} parça`, looks: (n) => `${n} görünüm`, episodes: (n) => `${n} bölüm`,
    epsLabel: "Bölümler", epAll: "Tümü", epNone: "görünüm yok", epSoon: "yakında", epFinal: (d) => `final · ${d}`,
    epEmpty: (e) => `${e}. bölümde görünüm yok`,
    toShop: "Mağazaya git", toSimilar: "Benzerine git", newTab: "yeni sekmede açılır", linkSoon: "Link yakında",
    soldOut: "Stokta yok", similar: "Benzeri", shops: "Nereden alabilirsin", noPrice: "Fiyat belli değil",
    total: "Görünümün tamamı", totalUnknown: (n) => `+ ${n} parçanın fiyatı belli değil`, totalSoldOut: (n) => `Stokta olmayan ${n} parça hesaba katılmadı.`,
    save: "Dolabıma ekle", unsave: "Dolabımdan çıkar", share: "Paylaş", close: "Kapat", expand: "Paneli büyüt", shrink: "Paneli küçült",
    added: "Dolabına eklendi", undoKeys: (mac) => `Geri almak için ${mac ? "Cmd" : "Ctrl"}+Z`, removed: "Dolabından çıkarıldı", undo: "Geri al", copied: "Link kopyalandı", copyFail: "Link kopyalanamadı",
    hint: (touch) => (touch ? "Kaydır · parçaya dokun, mağazaya git" : "Kaydır · parçaya tıkla, mağazaya git"),
    prev: "Önceki görünüm", next: "Sonraki görünüm",
    seePieces: (n) => `${n} parça`, morePieces: (n) => `${n} parça daha`, pieceAria: (b, n, p) => `${b}, ${n}, ${p}: parçayı gör`, pieceAriaSold: (b, n) => `${b}, ${n}, stokta yok: parçayı gör`,
    endTitle: "Hepsi bu kadar", endNext: (e, d) => `${e}. bölüm ${d}'ta yayında.`, endBody: "Yeni görünümler bölüm yayınlanınca eklenir.", backTop: "Başa dön",
    pickLook: "Bir görünüm seç; parçaları burada listelenir.",
    emptySearch: (q) => `“${q}” için sonuç yok`, emptySearchBody: "Marka, parça adı veya görünüm adıyla dene.",
    closetNote: "Sadece bu cihazda saklanır", closetEmpty: "Dolabın boş", closetEmptyBody: "Beğendiğin görünümü kalp ile kaydet; hepsi burada toplanır.", closetOpen: "Dolabımı aç", closetCount: (n) => `${n} görünüm`,
    goFeed: "Akışa dön", goAll: "Tümünü göster",
    missingTitle: "Bu görünüm artık yok", missingBody: "Kaldırılmış ya da link hatalı olabilir.",
    notFound: "Sayfa bulunamadı", notFoundBody: "Aradığın sayfa taşınmış olabilir.", goHome: "Ana sayfaya dön",
    errTitle: "Görünümler yüklenemedi", errBody: "Bağlantını kontrol edip tekrar dene.", reload: "Yenile",
    imgErr: "Görsel yüklenemedi", offline: "İnternet bağlantısı yok; görseller yüklenmeyebilir.",
    seriesTitle: "Diziler", seriesSub: (n, a) => `${n} dizi · ${a} tanesinde görünüm var`, soon: "Yakında",
    seriesSoonBody: "Bu dizinin görünümleri henüz eklenmedi.",
    moodTitle: "Moodboard", moodBody: "Moodboard yeni tasarımda ayrı bir bölüm olarak gelecek.", moodLink: "Mevcut moodboard'u aç",
    sceneAlt: (t, e, s) => `${t} — ${e}. bölüm, ${s}`,
    statLooks: "Görünüm", statLooksSub: (p, b) => `${p} parça · ${b} marka`,
    statLast: "Son bölüm", statLastSub: (n) => `${n} görünüm`,
    statTop: "En çok parça", statTopSub: (n) => `${n} parça · aramada göster`,
    statSeries: "Dizi", progress: (a, t) => `${a}/${t} bölüm yayında`,
  };

  /* ---------- Data ---------- */
  const LOOKS = Array.isArray(window.LOOKS) ? window.LOOKS.filter((l) => l && l.id && Array.isArray(l.products)) : null;
  const AIRED = +window.AIRED_EPISODES || 0;
  const slugify = (t) => String(t).toLocaleLowerCase("tr").replace(/[ıiİ]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // prototype.html-dəki eyni fallback siyahı (admin SERIES_LIST verirsə o istifadə olunur)
  const SERIES = (window.SERIES_LIST || [
    { name: "Başkalarının Hayatı", slug: "bh", aired: AIRED },
    { name: "Yaprak Dökümü" }, { name: "Deha 17" }, { name: "Muhteşem Yüzyıl" }, { name: "Uzak Şehir" }, { name: "Taşacak Bu Deniz" },
  ]).map((s) => ({ ...s, slug: s.slug || slugify(s.name) }));
  // [?] data-da yoxdur; data.js şərhindən: "11. bölüm (final) 12 Aralık 2026"
  const SERIES_META = { bh: { total: 11, finalDate: "12 Aralık", finalShort: "12 Ara" } };
  const TYPES = ["all", "dizi", "film", "event", "influencer"];
  const typeOf = (l) => (l.type || "dizi").toLowerCase(); // [?] data-da məzmun növü sahəsi yoxdur
  const seriesOf = (l) => SERIES.find((s) => s.name === l.series);
  const byId = (id) => LOOKS && LOOKS.find((l) => l.id === id);
  const sorted = LOOKS ? LOOKS.map((l, i) => [l, i]).sort((a, b) => (b[0].episode || 0) - (a[0].episode || 0) || a[1] - b[1]).map((x) => x[0]) : [];

  /* ---------- Bento plitələri üçün rəqəmlər: yalnız data-dan hesablanır ---------- */
  const STATS = (() => {
    if (!LOOKS || !LOOKS.length) return null;
    const prods = LOOKS.flatMap((l) => l.products), br = {};
    prods.forEach((p) => { const k = String(p.brand || "").trim(); if (k) br[k] = (br[k] || 0) + 1; });
    const top = Object.entries(br).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "tr"))[0] || null;
    const latest = sorted[0];
    return { looks: LOOKS.length, prods: prods.length, brands: Object.keys(br).length, top,
      lastEp: latest.episode, lastSeries: latest.series, lastN: LOOKS.filter((l) => l.series === latest.series && l.episode === latest.episode).length };
  })();

  /* ---------- Köməkçilər ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const one = (t) => String(t || "").replace(/\s*\n\s*/g, " ");
  const IMG = (p) => (!p ? "" : /^(https?:|data:|blob:)/.test(p) ? p : "../site/" + p);
  const safeUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u) ? u : null);
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\d?\./, ""); } catch (e) { return ""; } };
  const TL = (n) => (n == null || isNaN(n) ? null : "₺" + Number(n).toLocaleString("tr-TR", { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 }));
  const fold = (s) => String(s || "").toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").normalize("NFD").replace(/[̀-ͯ]/g, "");
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const MQ_SHEET = matchMedia("(max-width: 719.98px)");
  const behavior = () => (RM.matches ? "auto" : "smooth");
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  function sum(l) {
    const ps = l.products;
    const live = ps.filter((p) => p.available !== false);
    const known = live.filter((p) => TL(p.price));
    return { n: ps.length, total: known.reduce((s, p) => s + Number(p.price), 0), known: known.length, unknown: live.length - known.length, sold: ps.length - live.length };
  }

  /* ---------- İkonlar ---------- */
  const I = {
    heart: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.5-4.6-9.3-9.1C1.5 8.1 3.4 4.8 6.6 4.5c2-.2 3.6.9 4.4 2.3.8-1.4 2.4-2.5 4.4-2.3 3.2.3 5.1 3.6 3.9 6.7-1.8 4.5-9.3 9.1-9.3 9.1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    share: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    ext: '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    up: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
    down: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    feed: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="3"/></svg>',
    grid: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    bag: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke-linecap="round"/></svg>',
    info: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg>',
  };

  /* ---------- Vəziyyət ---------- */
  const S = { route: "home", slug: null, series: null, ep: "all", type: "all", q: "", mode: store.get("insane35:mod", "akis") === "izgara" ? "izgara" : "akis", cur: null, list: [] };
  let saved = store.get("insane35:dolap", []);
  if (!Array.isArray(saved)) saved = [];
  saved = saved.filter((id) => typeof id === "string" && (!LOOKS || byId(id))); // silinmiş ID-lər sayılmır (Q-17)

  const app = $("#app"), top = $("#top"), left = $("#left"), tools = $("#tools"), view = $("#view"), arrows = $("#arrows"), panel = $("#panel");
  const sheetRoot = $("#sheetRoot"), sheet = $("#sheet"), sheetBody = $("#sheetBody"), grab = $("#grab"), toastEl = $("#toast"), live = $("#live");

  /* ---------- Router ---------- */
  function parse() {
    let h = location.hash.replace(/^#\/?/, "");
    try { h = decodeURIComponent(h); } catch (e) {}
    const parts = h.split("/").filter(Boolean), rest = [];
    let g = null, b = null;
    parts.forEach((p) => { if (p.startsWith("g=")) g = p.slice(2); else if (p.startsWith("b=")) b = p.slice(2); else rest.push(p); });
    let route = "home", slug = null;
    if (rest[0] === "dizi") { if (rest[1]) { route = "series"; slug = rest[1]; } else route = "diziler"; }
    else if (rest[0] === "dolap") route = "dolap";
    else if (rest[0] === "mood") route = "mood";
    else if (rest.length) route = "404";
    if (rest.length > (route === "series" ? 2 : 1)) route = "404";
    return { route, slug, g, b };
  }
  function baseHash() {
    if (S.route === "series") return "dizi/" + S.slug + (S.ep !== "all" ? "/b=" + S.ep : "");
    if (S.route === "dolap") return "dolap";
    return "";
  }
  function writeUrl(id) {
    let h = baseHash();
    if (id) h += (h ? "/" : "") + "g=" + encodeURIComponent(id);
    const url = h ? "#" + h : location.pathname + location.search;
    if (url !== (location.hash || location.pathname + location.search)) history.replaceState(null, "", url);
  }
  const shareUrl = (id) => location.origin + location.pathname + "#g=" + encodeURIComponent(id);

  let lastRouteKey = "";
  function render() {
    const r = parse();
    const routeKey = r.route + "|" + (r.slug || "");
    if (routeKey !== lastRouteKey) { S.q = ""; tools.classList.remove("sopen"); }
    if (S.pendingQ) { S.q = S.pendingQ; S.pendingQ = null; }
    lastRouteKey = routeKey;
    S.route = r.route; S.slug = r.slug; S.series = null; S.target = r.g; S.ep = "all";
    if (S.route === "series") {
      S.series = SERIES.find((s) => s.slug === r.slug) || null;
      if (!S.series) S.route = "404";
      else if (r.b && LOOKS && LOOKS.some((l) => l.series === S.series.name && String(l.episode) === r.b)) S.ep = +r.b;
      if (r.b && S.ep === "all") S.fixUrl = true; // mövcud olmayan bölüm → URL düzəlir (Q-18)
    }
    if (S.route === "home" && r.g && byId(r.g) && S.type !== "all" && typeOf(byId(r.g)) !== S.type) S.type = "all";
    closeSheet(true);
    renderChrome();
    renderTools();
    renderView({ target: r.g });
    if (S.fixUrl) { S.fixUrl = false; writeUrl(r.g && byId(r.g) ? r.g : null); }
  }

  /* ---------- Chrome: sol menyu + yuxarı bar ---------- */
  function navCur(r) { return S.route === r ? ' aria-current="page"' : ""; }
  function renderChrome() {
    const n = saved.length;
    const withLooks = SERIES.filter((s) => LOOKS && LOOKS.some((l) => l.series === s.name));
    const st = STATS, ls = st && SERIES.find((s) => s.name === st.lastSeries);
    left.innerHTML = `<section class="tile t-nav span2"><a class="logo" href="#" data-home>insane<span>3.5</span></a>
      <nav class="mainnav" aria-label="${TXT.nav.menu}">
        <a href="#" data-home${navCur("home")}>${TXT.nav.home}</a>
        <a href="#dizi"${S.route === "diziler" ? ' aria-current="page"' : ""}>${TXT.nav.series}</a>
        <a href="#dolap"${navCur("dolap")}>${TXT.nav.closet}<span class="cnt" data-cnt aria-label="${TXT.closetCount(n)}">${n}</span></a>
        <a href="#mood"${navCur("mood")}>${TXT.nav.mood}</a>
      </nav></section>`;
    top.innerHTML = `<a class="logo" href="#" data-home>insane<span>3.5</span></a>
      <nav class="topnav" aria-label="${TXT.nav.menu}">
        <a class="tl" href="#dizi"${S.route === "diziler" || S.route === "series" ? ' aria-current="page"' : ""}>${TXT.nav.series}</a>
        <a class="tl" href="#mood"${navCur("mood")}>${TXT.nav.mood}</a>
        ${S.route === "home" || S.route === "series" ? `<button class="ib" type="button" id="searchBtn" aria-expanded="${tools.classList.contains("sopen")}" aria-controls="searchForm" aria-label="${TXT.searchLabel}">${I.search}</button>` : ""}
        <a class="ib" href="#dolap"${navCur("dolap")} aria-label="${TXT.nav.closet}, ${TXT.closetCount(n)}">${I.heart}<span class="cnt" data-cnt aria-hidden="true">${n}</span></a>
      </nav>`;
    renderCloset();
  }
  function progHTML(s) {
    const meta = SERIES_META[s.slug] || {}, SL = LOOKS ? LOOKS.filter((l) => l.series === s.name) : [];
    const aired = Math.max(+s.aired || 0, ...SL.map((l) => +l.episode || 0)), total = Math.max(+s.total || meta.total || 0, aired);
    if (!total) return "";
    const t = TXT.progress(aired, total) + (meta.finalShort && aired < total ? " · " + TXT.epFinal(meta.finalShort) : "");
    return `<span class="prog" aria-hidden="true"><span style="width:${Math.round((aired / total) * 100)}%"></span></span><span class="prog-t">${t}</span>`;
  }
  function renderCloset() {
    const c = $("#closetCard"); if (!c) return;
    const items = saved.slice().reverse().map(byId).filter(Boolean);
    c.innerHTML = `<p class="ch">${TXT.nav.closet}</p><p class="cn"><b>${items.length}</b> görünüm</p>
      ${items.length ? `<div class="row">${items.slice(0, 6).map((l) => `<img src="${esc(IMG(l.scene))}" alt="${esc(one(l.title))}" loading="lazy">`).join("")}</div>` : ""}
      <a href="#dolap">${TXT.closetOpen}</a><p class="note">${TXT.closetNote}</p>`;
  }
  function syncSaved() {
    $$(".sv[data-id]").forEach((b) => {
      const on = saved.includes(b.dataset.id);
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? TXT.unsave : TXT.save);
    });
    $$("[data-cnt]").forEach((e) => { e.textContent = saved.length; if (e.hasAttribute("aria-label")) e.setAttribute("aria-label", TXT.closetCount(saved.length)); });
    const tb = $('.topnav a[href="#dolap"]'); if (tb) tb.setAttribute("aria-label", `${TXT.nav.closet}, ${TXT.closetCount(saved.length)}`);
    renderCloset();
  }

  /* ---------- Alətlər sətri ---------- */
  const listRoutes = ["home", "series", "dolap"];
  function searchHTML() {
    return `<form class="search" id="searchForm" role="search" onsubmit="return false">
      <label class="sr" for="q">${TXT.searchLabel}</label>${I.search}
      <input id="q" type="search" placeholder="${TXT.searchPh}" autocomplete="off" enterkeyhint="search" value="${esc(S.q)}">
      <button class="x" type="button" data-clearq aria-label="${TXT.searchClear}"${S.q ? "" : " hidden"}>${I.close}</button></form>
      <p class="rc" id="rc" aria-live="polite"></p>`;
  }
  function modeHTML() {
    return `<div class="mode" role="group" aria-label="${TXT.modeLabel}">
      <button type="button" data-mode="akis" aria-pressed="${S.mode === "akis"}" aria-label="${TXT.modeFeed}" title="${TXT.modeFeed}">${I.feed}</button>
      <button type="button" data-mode="izgara" aria-pressed="${S.mode === "izgara"}" aria-label="${TXT.modeGrid}" title="${TXT.modeGrid}">${I.grid}</button></div>`;
  }
  function renderTools() {
    if (!LOOKS || !listRoutes.includes(S.route) || (S.route === "series" && !hasLooks(S.series))) { tools.innerHTML = ""; return; }
    if (S.route === "home") {
      const cnt = (t) => (t === "all" ? LOOKS.length : LOOKS.filter((l) => typeOf(l) === t).length);
      tools.innerHTML = `${searchHTML()}<div class="trow"><div class="chips" role="group" aria-label="${TXT.typesLabel}">
        ${TYPES.map((t) => `<button type="button" class="chip" data-type="${t}" aria-pressed="${S.type === t}">${TXT.types[t]}<span class="c">${cnt(t)}</span></button>`).join("")}
        </div>${modeHTML()}</div>`;
    } else if (S.route === "series") {
      const s = S.series, SL = LOOKS.filter((l) => l.series === s.name), meta = SERIES_META[s.slug] || {};
      const aired = Math.max(+s.aired || 0, ...SL.map((l) => +l.episode || 0));
      const totalEp = Math.max(+s.total || meta.total || 0, aired);
      const parts = SL.reduce((a, l) => a + l.products.length, 0);
      let eps = `<button type="button" class="ep" data-ep="all" aria-pressed="${S.ep === "all"}"><b>${TXT.epAll}</b><small>${TXT.looks(SL.length)}</small></button>`;
      for (let e = totalEp; e >= 1; e--) { // yenidən köhnəyə (lent kimi)
        const n = SL.filter((l) => +l.episode === e).length;
        if (n) eps += `<button type="button" class="ep" data-ep="${e}" aria-pressed="${S.ep === e}" aria-label="${TXT.ep(e)}, ${TXT.looks(n)}"><b>${e}</b><small>${TXT.looks(n)}</small></button>`;
        else if (e <= aired) eps += `<span class="ep none" role="note" aria-label="${TXT.ep(e)}: ${TXT.epNone}"><b>${e}</b><small>${TXT.epNone}</small></span>`;
        else { const lab = e === totalEp && meta.finalShort ? TXT.epFinal(meta.finalShort) : TXT.epSoon; eps += `<span class="ep soon" role="note" aria-label="${TXT.ep(e)}: ${lab}"><b>${e}</b><small>${lab}</small></span>`; }
      }
      tools.innerHTML = `<div class="shead"><div><p class="crumb"><a href="#dizi">${TXT.nav.series}</a> /</p><h1>${esc(s.name)}</h1>
        <p class="stat">${TXT.looks(SL.length)} · ${TXT.pieces(parts)}</p><div class="sprog">${progHTML(s)}</div></div>${modeHTML()}</div>
        <div class="eps" role="group" aria-label="${TXT.epsLabel}">${eps}</div>${searchHTML()}`;
    } else {
      tools.innerHTML = `<div class="shead"><div><h1>${TXT.nav.closet}</h1><p class="stat">${TXT.closetCount(saved.length)} · ${TXT.closetNote}</p></div>${saved.length ? modeHTML() : ""}</div>`;
    }
    const pe = tools.querySelector('button.ep[aria-pressed="true"]'); if (pe && S.ep !== "all") { const bx = pe.parentElement; bx.scrollLeft = pe.offsetLeft - bx.clientWidth / 2 + pe.offsetWidth / 2; }
    const sb = $("#searchBtn"); if (sb) sb.setAttribute("aria-expanded", tools.classList.contains("sopen"));
    const ch = tools.querySelector(".chips"); if (ch) { ch.addEventListener("scroll", chipEdges, { passive: true }); chipEdges(); }
  }
  // chip sırası kəsiləndə kənarda solğunluq (Q-10)
  function chipEdges() {
    const ch = tools.querySelector(".chips"); if (!ch) return;
    ch.classList.toggle("more-r", ch.scrollLeft + ch.clientWidth < ch.scrollWidth - 2);
    ch.classList.toggle("more-l", ch.scrollLeft > 2);
  }
  window.addEventListener("resize", () => chipEdges());
  const hasLooks = (s) => !!(s && LOOKS && LOOKS.some((l) => l.series === s.name));

  /* ---------- Siyahı ---------- */
  function items() {
    let a;
    if (S.route === "dolap") a = saved.slice().reverse().map(byId).filter(Boolean);
    else if (S.route === "series") a = sorted.filter((l) => l.series === S.series.name && (S.ep === "all" || +l.episode === S.ep));
    else a = sorted.filter((l) => S.type === "all" || typeOf(l) === S.type);
    if (S.q) {
      const q = fold(S.q).trim().split(/\s+/);
      a = a.filter((l) => { const hay = fold([one(l.title), l.label, l.series, l.character, ...l.products.flatMap((p) => [p.brand, p.name])].join(" ")); return q.every((w) => hay.includes(w)); });
    }
    return a;
  }

  /* ---------- View ---------- */
  let io = null;
  function emptyHTML(title, body, actions = "", icon = I.info) {
    return `<div class="empty" role="status"><div class="ei">${icon}</div><h2>${title}</h2>${body ? `<p>${body}</p>` : ""}${actions ? `<div class="acts2">${actions}</div>` : ""}</div>`;
  }
  function setPanelVisible(on) { app.classList.toggle("no-panel", !on); }
  function renderView(opt = {}) {
    if (io) { io.disconnect(); io = null; }
    view.className = "view"; arrows.hidden = true; view.scrollTop = 0;
    if (!LOOKS) {
      setPanelVisible(false);
      view.innerHTML = emptyHTML(TXT.errTitle, TXT.errBody, `<button class="btn" type="button" data-reload>${TXT.reload}</button>`);
      return setTitle();
    }
    if (S.route === "diziler") { setPanelVisible(false); view.innerHTML = seriesPage(); return setTitle(TXT.seriesTitle); }
    if (S.route === "mood") { setPanelVisible(false); view.innerHTML = `<div class="page"><h1>${TXT.moodTitle}</h1>${emptyHTML(TXT.soon, TXT.moodBody, `<a class="btn ghost" href="../site/prototype.html#mood">${TXT.moodLink}</a>`)}</div>`; return setTitle(TXT.moodTitle); }
    if (S.route === "404") { setPanelVisible(false); view.innerHTML = emptyHTML(TXT.notFound, TXT.notFoundBody, `<a class="btn" href="#" data-home>${TXT.goHome}</a>`); return setTitle(TXT.notFound); }
    if (S.route === "series" && !hasLooks(S.series)) { setPanelVisible(false); view.innerHTML = `<div class="page"><p class="crumb"><a href="#dizi">${TXT.nav.series}</a> /</p><h1>${esc(S.series.name)}</h1>${emptyHTML(TXT.soon, TXT.seriesSoonBody, `<a class="btn" href="#dizi">${TXT.nav.series}</a>`)}</div>`; return setTitle(S.series.name); }
    if (opt.target && !byId(opt.target)) {
      setPanelVisible(false);
      view.innerHTML = emptyHTML(TXT.missingTitle, TXT.missingBody, `<a class="btn" href="#" data-home>${TXT.goFeed}</a>`);
      return setTitle(TXT.missingTitle);
    }
    const a = items(); S.list = a;
    const rc = $("#rc"); if (rc) rc.textContent = S.q ? TXT.results(a.length) : "";
    if (!a.length) {
      setPanelVisible(false); S.cur = null;
      if (S.q) view.innerHTML = emptyHTML(esc(TXT.emptySearch(S.q)), TXT.emptySearchBody, `<button class="btn" type="button" data-clearq>${TXT.searchClear}</button>`, I.search);
      else if (S.route === "dolap") view.innerHTML = emptyHTML(TXT.closetEmpty, TXT.closetEmptyBody + " " + TXT.closetNote + ".", `<a class="btn" href="#" data-home>${TXT.goFeed}</a>`, I.heart);
      else if (S.route === "home") view.innerHTML = emptyHTML(TXT.typeEmpty[S.type] || TXT.soon, TXT.typeEmptyBody, `<button class="btn" type="button" data-type="all">${TXT.goAll}</button>`);
      else view.innerHTML = emptyHTML(TXT.epEmpty(S.ep), "", `<button class="btn" type="button" data-ep="all">${TXT.goAll}</button>`);
      return setTitle(S.route === "series" ? S.series.name : S.route === "dolap" ? TXT.nav.closet : "");
    }
    setPanelVisible(true);
    const start = opt.target && a.some((l) => l.id === opt.target) ? opt.target : opt.keep && a.some((l) => l.id === S.cur) ? S.cur : a[0].id;
    if (S.mode === "akis") renderFeed(a, start); else renderGrid(a, start);
  }

  function pillText(l) {
    const s = sum(l), t = s.unknown === 0 && s.sold === 0 && s.known > 0 ? TL(s.total) : null; // Q-07
    return TXT.seePieces(s.n) + (t ? " · " + t : "");
  }
  function reelHTML(l, i) {
    const shown = l.products.slice(0, 3), more = l.products.length - shown.length;
    const sticks = shown.map((p, j) => { const pr = TL(p.price) || TXT.noPrice, so = p.available === false;
      return `<button type="button" class="st${so ? " so" : ""}" data-open="${esc(l.id)}" data-i="${j}" aria-label="${esc(so ? TXT.pieceAriaSold(p.brand, p.name) : TXT.pieceAria(p.brand, p.name, pr))}"><img src="${esc(IMG(p.image))}" alt="" loading="lazy">${so ? `<span>${esc(p.brand)}</span><span class="st-so">${TXT.soldOut}</span>` : `<span>${esc(p.brand)} · ${esc(pr)}</span>`}</button>`; }).join("")
      + (more > 0 ? `<button type="button" class="st more" data-open="${esc(l.id)}" data-i="3" aria-label="${TXT.morePieces(more)}">+${more}</button>` : "");
    const on = saved.includes(l.id);
    return `<section class="reel" data-id="${esc(l.id)}" aria-label="${esc(one(l.title))}"><article class="card">
      ${i === 0 && !store.get("insane35:ipucu", false) ? `<p class="hint" id="hint">${TXT.hint(matchMedia("(pointer: coarse)").matches)}</p>` : ""}
      <img class="bgb" src="${esc(IMG(l.scene))}" alt="" aria-hidden="true" loading="lazy">
      <img class="scene" src="${esc(IMG(l.scene))}" style="object-position:${esc(l.scenePosition || "50% 30%")}" alt="${esc(TXT.sceneAlt(one(l.title), l.episode, l.series))}" ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
      <div class="fb" aria-hidden="true">${TXT.imgErr}</div><div class="grad"></div>
      <div class="info"><p class="kick">${TXT.ep(l.episode)} · ${esc(l.series)}</p><h2 class="ttl">${esc(l.title)}</h2>
        <div class="stick">${sticks}</div>
        <button type="button" class="pill" data-open="${esc(l.id)}">${I.bag}${esc(pillText(l))}</button></div>
      <div class="acts"><button type="button" class="ib sv" data-id="${esc(l.id)}" aria-pressed="${on}" aria-label="${on ? TXT.unsave : TXT.save}">${I.heart}</button>
        <button type="button" class="ib sh" data-share="${esc(l.id)}" aria-label="${TXT.share}">${I.share}</button></div>
    </article></section>`;
  }
  function endHTML() {
    let next = "";
    const s = S.route === "series" ? S.series : S.route === "home" && SERIES.filter(hasLooks).length === 1 ? SERIES.find(hasLooks) : null;
    const m = s && SERIES_META[s.slug];
    if (m && m.finalDate && (+s.aired || AIRED) < m.total) next = TXT.endNext(m.total, m.finalDate);
    return `<section class="reel end" aria-label="${TXT.endTitle}"><h2>${TXT.endTitle}</h2><p>${next || TXT.endBody}</p><button class="btn" type="button" data-top>${TXT.backTop}</button></section>`;
  }
  function renderFeed(a, start) {
    view.classList.add("feed");
    view.innerHTML = a.map(reelHTML).join("") + endHTML();
    arrows.hidden = false;
    arrows.innerHTML = `<button class="ib" type="button" data-step="-1" aria-label="${TXT.prev}" title="${TXT.prev} (↑ / K)">${I.up}</button><button class="ib" type="button" data-step="1" aria-label="${TXT.next}" title="${TXT.next} (↓ / J)">${I.down}</button>`;
    prepImgs(view);
    const el = view.querySelector(`.reel[data-id="${CSS.escape(start)}"]`);
    if (el && el !== view.firstElementChild) view.scrollTop = el.offsetTop;
    setCur(start, { initial: true });
    io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting && en.target.dataset.id) setCur(en.target.dataset.id);
    }), { root: view, threshold: 0.6 });
    $$(".reel[data-id]", view).forEach((r) => io.observe(r));
  }
  function renderGrid(a, start) {
    const SZ = ["l", "t", "s", "t", "s", "s", "t", "s"]; // bento: 2×5, 1×4, 1×3 sətir
    view.innerHTML = `<ul class="grid bento">${a.map((l, i) => `<li class="sz-${SZ[i % SZ.length]}"><button type="button" class="gc" data-pick="${esc(l.id)}"${l.id === start ? ' aria-current="true"' : ""}>
      <span class="gi" data-err="${TXT.imgErr}"><img src="${esc(IMG(l.scene))}" style="object-position:${esc(l.scenePosition || "50% 30%")}" alt="" loading="lazy" decoding="async"></span>
      <span class="gt">${esc(one(l.title))}</span><span class="gm">${TXT.ep(l.episode)} · ${TXT.pieces(l.products.length)}</span></button></li>`).join("")}</ul>`;
    prepImgs(view);
    setCur(start, { initial: true });
    const el = view.querySelector(`[data-pick="${CSS.escape(start)}"]`);
    if (el && start !== a[0].id) view.scrollTop = el.closest("li").offsetTop - view.clientHeight / 2 + el.offsetHeight / 2; // yalnız öz konteyneri
  }

  /* Şəkil yüklənmə / xəta vəziyyəti */
  function markImg(img, ok) {
    const box = img.closest(".card, .gi"); if (!box) return;
    box.classList.toggle("ok", ok); box.classList.toggle("err", !ok);
  }
  function prepImgs(root) {
    $$("img.scene, .gi img", root).forEach((img) => { if (img.complete) markImg(img, img.naturalWidth > 0); });
  }
  document.addEventListener("load", (e) => { if (e.target.matches && e.target.matches("img.scene, .gi img")) markImg(e.target, true); }, true);
  document.addEventListener("error", (e) => { if (e.target.matches && e.target.matches("img.scene, .gi img")) markImg(e.target, false); }, true);

  /* ---------- Aktiv görünüm ---------- */
  function setCur(id, o = {}) {
    if (!id) return;
    const changed = S.cur !== id;
    S.cur = id;
    const l = byId(id); if (!l) return;
    if (changed || o.initial || !panel.firstElementChild) panel.innerHTML = panelHTML(l, "p");
    $$(".gc[aria-current]", view).forEach((b) => b.removeAttribute("aria-current"));
    const gc = view.querySelector(`[data-pick="${CSS.escape(id)}"]`); if (gc) gc.setAttribute("aria-current", "true");
    tintFor(l);
    if ((changed && !o.initial) || (o.initial && S.target)) writeUrl(id);
    if (!o.initial) {
      if (changed && S.mode === "akis" && !MQ_SHEET.matches) live.textContent = `${one(l.title)} · ${TXT.pieces(l.products.length)}`;
      if (changed && S.mode === "akis") hideHint();
    }
    setTitle(one(l.title));
    updateArrows();
  }
  function updateArrows() {
    if (arrows.hidden) return;
    const i = S.list.findIndex((l) => l.id === S.cur);
    const [u, d] = $$("button", arrows); if (!u) return;
    u.disabled = i <= 0; d.disabled = i >= S.list.length - 1;
  }
  function hideHint() { const h = $("#hint"); if (h) { h.remove(); store.set("insane35:ipucu", true); } }
  function setTitle(t) { document.title = (t ? t + " — " : "") + TXT.title; }

  const tintCache = {};
  const cv = document.createElement("canvas"); cv.width = cv.height = 12;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  function tintFor(l) {
    const apply = (v) => { if (S.cur === l.id && v) document.body.style.setProperty("--tint", v); };
    if (tintCache[l.id]) return apply(tintCache[l.id]);
    const im = new Image(); im.src = IMG(l.scene);
    im.decode().then(() => {
      try { cx.drawImage(im, 0, 0, 12, 12); const d = cx.getImageData(0, 0, 12, 12).data; let r = 0, g = 0, b = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
        const n = d.length / 4; tintCache[l.id] = `${(r / n) | 0},${(g / n) | 0},${(b / n) | 0}`; apply(tintCache[l.id]); } catch (e) {}
    }).catch(() => {});
  }

  /* ---------- Panel / sheet məzmunu (B-nin nömrələnmiş siyahısı) ---------- */
  function goHTML(url, label, who) {
    return `<a class="go" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}${I.ext}<span class="sr">: ${esc(who)} (${TXT.newTab})</span></a>`;
  }
  function prodHTML(p, i) {
    const so = p.available === false, url = safeUrl(p.url), dom = p.domain || (url ? host(url) : ""), pr = TL(p.price);
    const who = `${p.brand} ${p.name}`;
    const shops = Array.isArray(p.shops) ? p.shops.filter((s) => s && safeUrl(s.url)) : [];
    const sim = p.similar && (so || !url) ? p.similar : null, simUrl = sim && safeUrl(sim.url);
    return `<li class="pi${so ? " so" : ""}" data-i="${i}" tabindex="-1">
      <span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <img class="th" src="${esc(IMG(p.image))}" alt="" loading="lazy">
      <div class="pm"><p class="br">${esc(p.brand)}</p><p class="nm" lang="${esc(p.lang || "tr")}">${esc(p.name)}</p>
        <p class="meta"><span class="pr${pr ? "" : " np"}">${pr ? `<span class="sr">${so ? TXT.soldOut + ", eski fiyat " : ""}</span>${pr}` : TXT.noPrice}</span>${so ? `<span class="badge">${TXT.soldOut}</span>` : ""}${dom ? `<span class="dom">${esc(dom)}</span>` : ""}</p>
        ${so ? "" : url ? goHTML(url, TXT.toShop, who) : `<span class="nolink">${TXT.linkSoon}</span>`}
      </div>
      ${shops.length ? `<div class="shops"><p class="shops-h">${TXT.shops}</p><ul>${shops.map((s) => `<li><a class="shop" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name || host(s.url))}${TL(s.price) ? ` <span>${TL(s.price)}</span>` : ""}${I.ext}<span class="sr"> (${TXT.newTab})</span></a></li>`).join("")}</ul></div>` : ""}
      ${sim ? `<div class="sim"><p class="sim-h">${TXT.similar}</p><div class="sim-row"><img src="${esc(IMG(sim.image))}" alt="" loading="lazy">
        <div class="pm"><p class="br">${esc(sim.brand)}</p><p class="nm" lang="${esc(sim.lang || p.lang || "tr")}">${esc(sim.name)}</p>
        <p class="meta"><span class="pr${TL(sim.price) ? "" : " np"}">${TL(sim.price) || TXT.noPrice}</span></p>
        ${simUrl ? goHTML(simUrl, TXT.toSimilar, `${sim.brand} ${sim.name}`) : `<span class="nolink">${TXT.linkSoon}</span>`}</div></div></div>` : ""}
    </li>`;
  }
  function panelHTML(l, ctx) {
    const s = seriesOf(l), m = sum(l), on = saved.includes(l.id), tid = ctx + "Title";
    const kick = s && hasLooks(s) ? `<a href="#dizi/${esc(s.slug)}/b=${l.episode}">${TXT.ep(l.episode)} · ${esc(l.series)}</a>` : `${TXT.ep(l.episode)} · ${esc(l.series)}`;
    let foot = "";
    if (m.n > 1 && m.known > 0) {
      foot = `<footer class="pf"><p>${TXT.total}<b>${TL(m.total)}</b></p>${m.unknown ? `<p class="pn">${TXT.totalUnknown(m.unknown)}</p>` : ""}${m.sold ? `<p class="pn">${TXT.totalSoldOut(m.sold)}</p>` : ""}</footer>`;
    }
    return `<div class="pbody"><div class="pscroll">
        <div class="ph-top"><p class="ph-k">${kick}</p><div class="ph-acts">
          <button type="button" class="ib sv" data-id="${esc(l.id)}" aria-pressed="${on}" aria-label="${on ? TXT.unsave : TXT.save}">${I.heart}</button>
          <button type="button" class="ib sh" data-share="${esc(l.id)}" aria-label="${TXT.share}">${I.share}</button>
          ${ctx === "s" ? `<button type="button" class="ib" data-close aria-label="${TXT.close}">${I.close}</button>` : ""}</div></div>
        <header class="ph"><h2 id="${tid}" tabindex="-1">${esc(one(l.title))}</h2>
        ${l.description ? `<p class="ph-d">${esc(l.description)}</p>` : ""}
        <p class="ph-n">${TXT.pieces(m.n)}</p></header>
      <ol class="plist" aria-labelledby="${tid}">${l.products.map(prodHTML).join("")}</ol></div>${foot}</div>`;
  }
  let progScroll = 0;
  function flash(root, i, focus) {
    progScroll = Date.now() + 900;
    const li = root.querySelector(`.pi[data-i="${i}"]`); if (!li) return;
    const sc = li.closest(".pscroll"); // yalnız panelin öz scroll-u (səhifə sürüşmür)
    if (sc) { const top = li.offsetTop, h = sc.clientHeight, pad = 56;
      if (top < sc.scrollTop + pad || top + li.offsetHeight > sc.scrollTop + h) sc.scrollTo({ top: Math.max(0, top - pad), behavior: behavior() }); }
    li.classList.add("flash"); setTimeout(() => li.classList.remove("flash"), 1400);
    if (focus) li.focus({ preventScroll: true });
  }

  /* ---------- Görünümü aç: desktop panel / mobil sheet ---------- */
  function openLook(id, i, trigger) {
    if (MQ_SHEET.matches) return openSheet(id, i, trigger);
    if (S.cur !== id) setCur(id);
    if (i != null) flash(panel, i, true);
    else { const h = panel.querySelector("h2"); if (h) h.focus(); }
  }
  let sheetTrigger = null, sheetTimer = null;
  function openSheet(id, i, trigger) {
    const l = byId(id); if (!l) return;
    clearTimeout(sheetTimer);
    sheetTrigger = trigger || document.activeElement;
    sheetBody.innerHTML = panelHTML(l, "s");
    sheet.classList.remove("full"); grab.setAttribute("aria-label", TXT.expand);
    sheetRoot.hidden = false; app.inert = true;
    requestAnimationFrame(() => requestAnimationFrame(() => sheetRoot.classList.add("open")));
    setTimeout(() => {
      if (i != null) flash(sheetBody, i, true);
      else { const h = $("#sTitle"); if (h) h.focus(); }
    }, RM.matches ? 0 : 200);
    $(".pscroll", sheetBody).addEventListener("scroll", onSheetScroll, { passive: true });
  }
  function closeSheet(instant) {
    if (sheetRoot.hidden) return;
    sheetRoot.classList.remove("open"); app.inert = false;
    const done = () => { sheetRoot.hidden = true; sheetBody.innerHTML = ""; };
    if (instant || RM.matches) done(); else sheetTimer = setTimeout(done, 280);
    if (!instant && sheetTrigger && document.contains(sheetTrigger)) sheetTrigger.focus({ preventScroll: true });
    sheetTrigger = null;
  }
  function setFull(on) { sheet.classList.toggle("full", on); grab.setAttribute("aria-label", on ? TXT.shrink : TXT.expand); }
  function onSheetScroll(e) { if (Date.now() < progScroll) return; if (!sheet.classList.contains("full") && e.target.scrollTop > 12) setFull(true); }
  // Sürüşdürmə: tutacaqdan yuxarı = 92%, aşağı = 55% / bağla
  let drag = null;
  grab.addEventListener("pointerdown", (e) => { drag = { y: e.clientY, h: sheet.getBoundingClientRect().height, moved: false }; grab.setPointerCapture(e.pointerId); sheet.classList.add("drag"); });
  grab.addEventListener("pointermove", (e) => {
    if (!drag) return; const dy = e.clientY - drag.y; if (Math.abs(dy) > 6) drag.moved = true;
    sheet.style.height = Math.max(120, Math.min(innerHeight * 0.92, drag.h - dy)) + "px";
  });
  const endDrag = (e) => {
    if (!drag) return; const dy = e.clientY - drag.y, moved = drag.moved, wasFull = sheet.classList.contains("full"); drag = null;
    sheet.classList.remove("drag"); sheet.style.height = "";
    if (!moved) return setFull(!wasFull);
    if (dy < -50) setFull(true); else if (dy > 60) { if (wasFull && dy < 260) setFull(false); else closeSheet(); }
  };
  grab.addEventListener("pointerup", endDrag);
  grab.addEventListener("pointercancel", endDrag);
  grab.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFull(!sheet.classList.contains("full")); } });
  grab.addEventListener("click", (e) => { if (e.detail === 0) setFull(!sheet.classList.contains("full")); });
  // pscroll yuxarıdadırsa barmaqla aşağı çəkmək sheet-i kiçildir/bağlayır
  let ty = null;
  sheetBody.addEventListener("touchstart", (e) => { const sc = $(".pscroll", sheetBody); ty = sc && sc.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  sheetBody.addEventListener("touchend", (e) => {
    if (ty == null) return; const dy = e.changedTouches[0].clientY - ty; ty = null;
    if (dy > 90) { if (sheet.classList.contains("full")) setFull(false); else closeSheet(); }
  }, { passive: true });
  MQ_SHEET.addEventListener("change", () => { if (!MQ_SHEET.matches) closeSheet(true); });

  /* ---------- Dolabım, paylaşma, toast ---------- */
  function persist() { store.set("insane35:dolap", saved); }
  function toggleSave(id) {
    const prev = saved.slice(), had = saved.includes(id), idx = S.list.findIndex((l) => l.id === id), back = document.activeElement;
    saved = had ? saved.filter((x) => x !== id) : [...saved, id];
    persist(); syncSaved();
    toast(had ? TXT.removed : TXT.added, () => { saved = prev; persist(); syncSaved(); if (S.route === "dolap") { S.cur = id; refreshDolap(id); } else if (back && document.contains(back)) back.focus({ preventScroll: true }); });
    if (S.route === "dolap") refreshDolap(null, idx);
  }
  // Dolabımda dəyişiklikdən sonra fokus itmir (Q-02): növbəti görünümə, boşdursa "Akışa dön"-ə
  function refreshDolap(focusId, idx) {
    renderTools(); renderView({ keep: true });
    let id = focusId;
    if (!id && S.list.length) id = S.list[Math.max(0, Math.min(idx, S.list.length - 1))].id;
    const sel = id ? (S.mode === "akis" ? `.reel[data-id="${CSS.escape(id)}"] .sv` : `[data-pick="${CSS.escape(id)}"]`) : ".empty .btn";
    const el = view.querySelector(sel);
    if (el) { if (id && S.mode === "akis") { const r = el.closest(".reel"); view.scrollTop = r.offsetTop; } el.focus({ preventScroll: S.mode === "akis" }); }
  }
  async function share(id) {
    const l = byId(id); if (!l) return;
    const url = shareUrl(id);
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title: one(l.title) + " — " + TXT.title, url }); return; } catch (e) { if (e && e.name === "AbortError") return; }
    }
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch (e2) {} ta.remove();
    }
    toast(ok ? TXT.copied : TXT.copyFail, null, 2000);
  }
  let tTimer = null, toastUndo = null, kbd = false;
  document.addEventListener("keydown", () => { kbd = true; }, true);
  document.addEventListener("pointerdown", () => { kbd = false; }, true);
  function toast(msg, undo, ms = 4000) {
    clearTimeout(tTimer);
    toastUndo = undo || null;
    toastEl.innerHTML = `<span>${esc(msg)}</span>${undo ? `<span class="sr">. ${TXT.undoKeys(/Mac|iPhone|iPad/.test(navigator.platform))}</span><button type="button" class="undo" aria-keyshortcuts="Control+Z Meta+Z">${TXT.undo}</button>` : ""}`;
    toastEl.classList.add("on");
    if (undo) toastEl.querySelector(".undo").onclick = () => { const f = toastUndo; hideToast(); if (f) f(); };
    tTimer = setTimeout(hideToast, undo && kbd ? 10000 : ms); // klaviatura istifadəçisinə 10 s
  }
  function hideToast() { toastEl.classList.remove("on"); toastUndo = null; }
  document.addEventListener("keydown", (e) => {
    if (toastUndo && (e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === "z" || e.key === "Z") && !e.target.closest("input, textarea")) {
      e.preventDefault(); const f = toastUndo; hideToast(); f();
    }
  });
  toastEl.addEventListener("mouseenter", () => clearTimeout(tTimer));
  toastEl.addEventListener("mouseleave", () => { if (toastEl.classList.contains("on")) tTimer = setTimeout(hideToast, 2000); });
  toastEl.addEventListener("focusin", () => clearTimeout(tTimer));

  /* ---------- Seriallar səhifəsi ---------- */
  function seriesPage() {
    const active = SERIES.filter(hasLooks).length;
    return `<div class="page"><h1>${TXT.seriesTitle}</h1><p class="sub">${TXT.seriesSub(SERIES.length, active)}</p><ul class="sgrid">${SERIES.map((s) => {
      const SL = LOOKS.filter((l) => l.series === s.name);
      if (!SL.length) return `<li><div class="sc soon"><div class="cv" aria-hidden="true">${esc(s.name.charAt(0))}</div><p class="nm">${esc(s.name)}</p><p class="mt">${TXT.soon}</p></div></li>`;
      const c = SL[0];
      return `<li class="big"><a class="sc" href="#dizi/${esc(s.slug)}"><div class="cv"><img src="${esc(IMG(c.scene))}" style="object-position:${esc(c.scenePosition || "50% 30%")}" alt="" loading="lazy"></div><p class="nm">${esc(s.name)}</p><p class="mt">${TXT.looks(SL.length)} · ${TXT.pieces(SL.reduce((x, l) => x + l.products.length, 0))}</p><p class="mt sp">${progHTML(s)}</p></a></li>`;
    }).join("")}</ul></div>`;
  }

  /* ---------- Hadisələr ---------- */
  function step(d) {
    if (S.mode !== "akis" || !view.classList.contains("feed")) return;
    const i = S.list.findIndex((l) => l.id === S.cur), n = Math.max(0, Math.min(S.list.length - 1, i + d));
    const el = view.querySelector(`.reel[data-id="${CSS.escape(S.list[n].id)}"]`);
    if (el) view.scrollTo({ top: el.offsetTop, behavior: behavior() });
  }
  function setEp(v) {
    S.ep = v === "all" ? "all" : +v;
    $$("button.ep", tools).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ep === String(S.ep))));
    writeUrl(null); renderView();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    if (t.matches("[data-home]") && parse().route === "home" && !location.hash.includes("g=")) { e.preventDefault(); S.type = "all"; render(); view.focus && $("#main").focus(); return; }
    if (t.matches("a[href^='#']")) { if (t.closest("#sheet")) closeSheet(true); return; }
    if (t.dataset.open) { e.preventDefault(); return openLook(t.dataset.open, t.dataset.i != null ? +t.dataset.i : null, t); }
    if (t.dataset.pick) { const id = t.dataset.pick; if (MQ_SHEET.matches) { setCur(id); openSheet(id, null, t); } else openLook(id, null, t); return; }
    if (t.matches(".sv")) return toggleSave(t.dataset.id);
    if (t.dataset.share) return share(t.dataset.share);
    if (t.dataset.step) return step(+t.dataset.step);
    if (t.dataset.brand) { // ən çox parça olan marka → axtarış
      if (parse().route === "home") { S.q = t.dataset.brand; renderTools(); renderView(); } else { S.pendingQ = t.dataset.brand; location.hash = "#"; }
      return;
    }
    if (t.dataset.type) { S.type = t.dataset.type; renderTools(); writeUrl(null); renderView(); const b = tools.querySelector(`[data-type="${t.dataset.type}"]`); if (b) b.focus(); return; }
    if (t.dataset.ep) { if (t.closest("#tools")) setEp(t.dataset.ep); else { setEp(t.dataset.ep); const b = tools.querySelector('[data-ep="all"]'); if (b) b.focus(); } return; }
    if (t.dataset.mode) { if (S.mode === t.dataset.mode) return; S.mode = t.dataset.mode; store.set("insane35:mod", S.mode); $$("[data-mode]", tools).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === S.mode))); renderView({ keep: true }); return; }
    if (t.matches("[data-top]")) { view.scrollTo({ top: 0, behavior: behavior() }); const f = view.querySelector(".st, .pill"); if (f) f.focus({ preventScroll: true }); return; }
    if (t.matches("[data-close]")) return closeSheet();
    if (t.matches("[data-reload]")) return location.reload();
    if (t.matches("[data-clearq]")) { S.q = ""; const q = $("#q"); if (q) { q.value = ""; q.focus(); } syncClear(); renderView(); return; }
    if (t.id === "searchBtn") { const o = tools.classList.toggle("sopen"); t.setAttribute("aria-expanded", o); if (o) { const q = $("#q"); if (q) q.focus(); } return; }
  });
  $(".backdrop").addEventListener("click", () => closeSheet());
  let qTimer = null;
  function syncClear() { const x = $("#searchForm [data-clearq]"); if (x) x.hidden = !S.q; }
  document.addEventListener("input", (e) => {
    if (e.target.id !== "q") return;
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { S.q = e.target.value.trim(); syncClear(); renderView(); }, 160);
  });
  document.addEventListener("keydown", (e) => {
    if (!sheetRoot.hidden) {
      if (e.key === "Escape") { e.preventDefault(); return closeSheet(); }
      if (e.key === "Tab") { // fokus tələsi
        const f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', sheet).filter((x) => x.offsetParent !== null);
        if (!f.length) return; const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!sheet.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    const t = e.target;
    if (e.key === "Escape" && t.id === "q") { if (t.value) { t.value = ""; S.q = ""; syncClear(); renderView(); } else if (tools.classList.contains("sopen")) { tools.classList.remove("sopen"); const sb = $("#searchBtn"); if (sb) { sb.setAttribute("aria-expanded", "false"); sb.focus(); } } return; }
    if (e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea, select, [contenteditable], .right, .eps, .chips")) return;
    if (S.mode === "akis" && view.classList.contains("feed")) {
      if (e.key === "ArrowDown" || e.key === "j" || e.key === "J") { e.preventDefault(); return step(1); }
      if (e.key === "ArrowUp" || e.key === "k" || e.key === "K") { e.preventDefault(); return step(-1); }
    }
    if (S.route === "series" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const opts = ["all", ...$$("button.ep", tools).map((b) => b.dataset.ep).filter((x) => x !== "all").sort((a, b) => a - b)];
      const i = opts.indexOf(String(S.ep)), n = opts[Math.max(0, Math.min(opts.length - 1, i + (e.key === "ArrowRight" ? 1 : -1)))];
      if (n !== String(S.ep)) { e.preventDefault(); setEp(n); }
    }
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("offline", () => toast(TXT.offline, null, 4000));
  window.addEventListener("storage", (e) => { if (e.key === "insane35:dolap") { saved = store.get("insane35:dolap", []); syncSaved(); } });

  { const qp = new URLSearchParams(location.search).get("q"); if (qp) S.pendingQ = qp.trim(); }
  render();
})();
