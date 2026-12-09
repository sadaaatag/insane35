(function () {
  const looks = (window.LOOKS || []).slice().sort((a, b) => (a.episode || 99) - (b.episode || 99));
  const root = document.getElementById("look");
  const strip = root.querySelector(".strip");
  const rail = root.querySelector(".rail");
  const sceneImg = root.querySelector(".scene__img");
  const tpl = document.getElementById("card-tpl");
  const favBadge = document.querySelector(".fav-count__n");
  const FAV_KEY = "insane35:favs";

  const fmt = (n) => n.toLocaleString("tr-TR", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + " TL";
  const favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
  const favId = (look, p) => look.id + ":" + p.name;

  function updateFavBadge() {
    favBadge.textContent = favs.size;
    favBadge.hidden = favs.size === 0;
  }

  function bind(name, value) {
    root.querySelectorAll(`[data-bind="${name}"]`).forEach((el) => (el.textContent = value));
  }

  function summary(look) {
    const n = look.products.length;
    const prices = look.products.map((p) => p.price);
    const parts = `${n} PARÇA`;
    return prices.every((p) => typeof p === "number")
      ? `${parts}  ·  ${fmt(prices.reduce((a, b) => a + b, 0))}`
      : parts;
  }

  const eps = root.querySelector(".eps");
  const chars = root.querySelector(".chars");
  const lastEp = Math.max(0, ...looks.map((l) => l.episode || 0));
  const AIRED = Math.max(lastEp, window.AIRED_EPISODES || 0);
  const OTHER = "Diğer";
  const charOf = (l) => l.character || OTHER;
  let who = null; // character filter; null = everyone
  const pool = () => (who ? looks.filter((l) => charOf(l) === who) : looks);
  const firstOf = (n) => pool().find((l) => l.episode === n);

  // characters ordered by number of looks; "Diğer" (not identified) last
  const castList = (() => {
    const count = new Map();
    looks.forEach((l) => count.set(charOf(l), (count.get(charOf(l)) || 0) + 1));
    return [...count].sort((a, b) => (a[0] === OTHER) - (b[0] === OTHER) || b[1] - a[1]);
  })();

  function chip(cls, text, current, onClick, title) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.innerHTML = text;
    b.setAttribute("aria-current", String(current));
    if (title) b.title = title;
    b.addEventListener("click", onClick);
    return b;
  }

  function setWho(name) {
    who = name;
    const list = pool();
    const target = list.includes(current) ? current : list.find((l) => l.episode === current?.episode) || list[0];
    go(target.id, { force: true });
  }

  function renderChars() {
    chars.hidden = castList.length < 2;
    chars.innerHTML = '<span class="eps__label">Karakter</span>';
    chars.appendChild(chip("chars__item", `Hepsi<sup>${looks.length}</sup>`, !who, () => setWho(null)));
    castList.forEach(([name, n]) => {
      const b = chip("chars__item", "", who === name, () => setWho(who === name ? null : name), `${name} · ${n} kombin`);
      b.textContent = name;
      b.lang = "tr";
      b.insertAdjacentHTML("beforeend", `<sup>${n}</sup>`);
      chars.appendChild(b);
    });
  }

  function renderEps(active) {
    eps.hidden = !AIRED;
    eps.innerHTML = '<span class="eps__label">Bölüm</span>';
    const prev = document.createElement("button");
    const next = document.createElement("button");
    prev.className = next.className = "eps__step";
    prev.type = next.type = "button";
    prev.innerHTML = "&#8249;"; next.innerHTML = "&#8250;";
    prev.setAttribute("aria-label", "Önceki bölüm"); next.setAttribute("aria-label", "Sonraki bölüm");
    const step = (d) => { for (let n = active.episode + d; n >= 1 && n <= AIRED; n += d) if (firstOf(n)) return n; return null; };
    const p = step(-1), q = step(1);
    prev.disabled = !p; next.disabled = !q;
    prev.onclick = () => p && go(firstOf(p).id);
    next.onclick = () => q && go(firstOf(q).id);
    eps.appendChild(prev);
    for (let n = 1; n <= AIRED; n++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "eps__item";
      b.textContent = n;
      const has = firstOf(n);
      b.disabled = !has;
      b.title = has
        ? `${n}. Bölüm · ${pool().filter((l) => l.episode === n).length} kombin`
        : `${n}. Bölüm · ${who ? who + " için kombin yok" : "kombin bulunamadı"}`;
      b.setAttribute("aria-current", String(n === active.episode));
      if (has) b.addEventListener("click", () => go(has.id));
      eps.appendChild(b);
    }
    eps.appendChild(next);
  }

  function renderStrip(active) {
    strip.innerHTML = "";
    pool().filter((l) => !active.episode || l.episode === active.episode).forEach((look, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "strip__item";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(look.id === active.id));
      b.innerHTML = `<div class="strip__thumb"><img alt="${look.label}" src="${look.scene}"></div>
        <div class="strip__label"><b>${look.episode ? String(i + 1).padStart(2, "0") : look.id}</b><span>${look.label}</span></div>`;
      b.addEventListener("click", () => go(look.id));
      strip.appendChild(b);
    });
  }

  function renderRail(look) {
    rail.innerHTML = "";
    look.products.forEach((p) => {
      const card = tpl.content.firstElementChild.cloneNode(true);
      card.classList.add(p.imageFit === "square" ? "card--square" : "card--portrait");
      const img = card.querySelector(".card__media img");
      img.src = p.image;
      img.alt = `${p.brand} — ${p.name}`;
      card.querySelector(".card__brand").textContent = p.brand;
      const nameEl = card.querySelector(".card__name");
      nameEl.textContent = p.name;
      nameEl.lang = p.lang || "en";
      card.querySelector(".card__brand").lang = p.lang || "en";
      card.querySelector(".card__price").textContent = p.price != null ? fmt(p.price) : "Fiyat bilgisi yok";

      const links = card.querySelectorAll(".card__media, .card__name, .card__store, .card__add");
      if (p.url) links.forEach((a) => (a.href = p.url));
      else links.forEach((a) => a.removeAttribute("href"));
      card.querySelector(".card__store").textContent = p.domain ? p.domain + "  ↗" : "";

      if (p.available === false) {
        card.classList.add("card--soldout");
        const badge = document.createElement("span");
        badge.className = "card__badge";
        badge.textContent = "Artık stokta yok";
        card.querySelector(".card__media").appendChild(badge);
      }
      if (p.similar) {
        const s = p.similar;
        const sim = document.createElement("a");
        sim.className = "card__similar";
        if (s.url) { sim.href = s.url; sim.target = "_blank"; sim.rel = "noopener"; }
        sim.innerHTML = `<img alt="" src="${s.image}"><span><small>Benzer ürün</small><b></b><em></em></span>`;
        sim.querySelector("b").textContent = `${s.brand} — ${s.name}`;
        sim.querySelector("em").textContent = s.price != null ? fmt(s.price) : (s.domain || "");
        card.querySelector(".card__meta").appendChild(sim);
      }

      const note = card.querySelector(".card__note");
      if (!p.verified) {
        note.hidden = false;
        note.textContent = p.url
          ? "Ürün sayfası doğrulanmadı — marka sitesine yönlendirir."
          : "Kaynak: paylaşılan post. Ürün henüz doğrulanmadı.";
      }

      const fav = card.querySelector(".card__fav");
      const id = favId(look, p);
      fav.setAttribute("aria-pressed", String(favs.has(id)));
      fav.addEventListener("click", () => {
        favs.has(id) ? favs.delete(id) : favs.add(id);
        localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
        fav.setAttribute("aria-pressed", String(favs.has(id)));
        updateFavBadge();
      });
      rail.appendChild(card);
    });
    rail.scrollTop = 0;
  }

  function render(look) {
    bind("character", look.character || "");
    bind("series", look.series || "");
    bind("title", look.title);
    bind("description", look.description);
    bind("summary", summary(look));
    bind("lookNo", look.episode ? `${look.episode}. BÖLÜM` : look.id.replace(/(\D)(\d)/, "$1 $2"));
    bind("caption", [look.episode ? `${look.episode}. Bölüm` : "Sahne", look.series].filter(Boolean).join(" · "));
    const scene = sceneImg.parentElement;
    scene.classList.toggle("scene--lowres", !!look.sceneLowRes);
    scene.style.setProperty("--scene-bg", `url("${look.scene}")`);
    sceneImg.style.objectPosition = look.scenePosition || "";
    // Low-res stills: cap the upscale so they stay sharp instead of filling the column.
    sceneImg.style.maxWidth = sceneImg.style.maxHeight = "";
    sceneImg.onload = () => {
      if (!look.sceneLowRes) return;
      const MAX_UPSCALE = 1.35;
      sceneImg.style.maxWidth = `min(88%, ${sceneImg.naturalWidth * MAX_UPSCALE}px)`;
      sceneImg.style.maxHeight = `min(82%, ${sceneImg.naturalHeight * MAX_UPSCALE}px)`;
    };
    sceneImg.src = look.scene;
    sceneImg.alt = `${look.character || look.label} — sahne`;
    document.title = `${look.character ? look.character + " · " : ""}${look.title.replace(/\n/g, " ")} — insane 3.5`;
    renderChars();
    renderEps(look);
    renderStrip(look);
    renderRail(look);
    // keep the active thumbnail visible without nudging the page
    const sel = strip.querySelector('[aria-selected="true"]');
    if (sel) {
      const left = sel.offsetLeft - strip.offsetLeft;
      if (left < strip.scrollLeft) strip.scrollLeft = left;
      else if (left + sel.offsetWidth > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = left + sel.offsetWidth - strip.clientWidth;
    }
  }

  let current = null;
  const slug = (t) => t.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
  function writeHash(look) {
    const h = "#" + look.id.toLowerCase() + (who ? "&k=" + slug(who) : "");
    if (location.hash !== h) history.replaceState(null, "", h);
  }
  function readHash() {
    const [id, q] = location.hash.slice(1).split("&k=");
    const name = q && castList.map((c) => c[0]).find((c) => slug(c) === q);
    who = name || null;
    return id;
  }

  function go(id, { instant = false, force = false } = {}) {
    const list = pool();
    const look = list.find((l) => l.id.toLowerCase() === String(id).toLowerCase()) || list[0];
    if (!look || (look === current && !force)) return;
    current = look;
    writeHash(look);
    if (instant) return render(look);
    root.classList.add("is-switching");
    setTimeout(() => {
      render(look);
      requestAnimationFrame(() => root.classList.remove("is-switching"));
    }, 220);
  }

  document.addEventListener("keydown", (e) => {
    if (!current || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const list = pool();
      const i = list.indexOf(current) + (e.key === "ArrowRight" ? 1 : -1);
      if (list[i]) go(list[i].id);
    } else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && current.episode) {
      // ↑ / ↓ jump to the previous / next episode that has looks
      e.preventDefault();
      const d = e.key === "ArrowDown" ? 1 : -1;
      for (let n = current.episode + d; n >= 1 && n <= AIRED; n += d) {
        const l = firstOf(n);
        if (l) return go(l.id);
      }
    }
  });
  window.addEventListener("hashchange", () => {
    const before = who;
    const id = readHash();
    go(id, { force: before !== who });
  });

  updateFavBadge();
  go(readHash() || looks[0]?.id, { instant: true });
})();
