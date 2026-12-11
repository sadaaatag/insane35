# insane 3.5 — proje notları (Claude için)

Dizilerde/ekranda görülen kıyafetleri bulup satış linkleriyle gösteren site. Şu an **prototip**: tek HTML dosyası + admin paneli, build yok, sunucu tarafı yok.

## Çalışma kuralları (kullanıcıdan)
- Sadece bu proje klasöründe çalış; başka klasörlere bakma/dokunma.
- Kullanıcı Türkçe/Azerbaycanca yazar → **Türkçe** cevap ver. Kısa ve net ol, gereksiz soru sorma, **token harcamasını az tut**.
- UI/UX/dev kararlarını kendin doğru şekilde ver ("doğru olan neyse sen ayarla").
- Herkese açık yayın (GitHub push, Pages ayarı vb.) öncesi kullanıcıdan açık onay al.

## Dosyalar
- `site/prototype.html` — **asıl site** (HTML+CSS+JS tek dosyada). Hash routing.
- `site/admin.html` — admin paneli (görünümler, moodboard pinleri, diziler, karakterler).
- `site/data.js` — `window.LOOKS` (görünümler), `window.AIRED_EPISODES`; admin'den dışa aktarılınca `window.SERIES_LIST`, `window.CAST_LIST` de olur.
- `site/moodboard.js` — `window.PINS` (Pinterest pinleri). Boşsa sitede dizi görünümlerinden "Örnek" pinler gösterilir.
- `site/db.js` — admin'in tarayıcıya (localStorage `insane35:db`) kaydettiği veriyi dosyalardaki verinin yerine koyar. Hem site hem admin yükler.
- `site/assets/` — sahne kareleri ve ürün resimleri.
- `site/index.html`, `app.js`, `styles.css` — **eski site**, kullanılmıyor; dokunma.
- `index.html` (kök) — `site/prototype.html`'e yönlendirir (GitHub Pages için).
- `_tools/serve.js` — yerel sunucu: `node _tools/serve.js` → http://127.0.0.1:8765/site/prototype.html
- `_ref/` — referans resimler, git'e dahil değil.

## Site yapısı (prototype.html)
Route'lar (`render()`):
- `''` ana sayfa (genel, kategori bazlı: Dizi / Film / Event / Influencer / Moodboard)
- `#dizi` yayındaki diziler listesi
- `#dizi/<slug>` dizi sayfası (tam ekran katman; bölüm + karakter filtresi). Slug `SERIES` listesinden; BH = `bh`.
- `#g=<ID>` görünüm (look), `#p=<ID>` moodboard pini
- `#mood` moodboard (Pinterest tarzı pin duvarı)
- `#seri`, `#k=` eski sayfalar, linklenmiyor.

Görünüm/pin açılışı (Pinterest/Instagram deseni): site içinden tıklanınca **tam ekran modal** + `history.pushState` ile kendi URL'si; geri tuşu/Esc/✕ kapatır. Doğrudan linkle/yenilemeyle gelince aynı içerik **tam sayfa** (`lookPage`). İkisi de `lookView(l, el, modal)` ile çizilir.

Önemli fonksiyonlar: `show`, `close`, `lookView`, `lookPage`, `prodEl` (ürün satırı, çoklu mağaza), `setMeta`, `crumbs`, `sheet` (dizi sayfası), `seriesList`, `mood`, `loadPins`, `portal`.

## Veri modeli
Görünüm (look): `id, series, episode, character, title ("\n" satır atlar), description, scene, scenePosition, source, products[]`
Pin: `id, image, title, description, source, products[]`
Ürün: `brand, name, price (sayı|null), url (ana satış linki), domain, image, available (false = stokta yok), lang, match ("ayni"|"benzer", sadece pin), shops: [{name, url, price}]` (ek mağazalar → sitede "Nereden alabilirsin" etiketleri)
Dizi: `name, slug, tint (renk), aired (yayınlanan bölüm)`. Görünümü olan dizinin sayfası açılır, olmayan "Yakında".

## Tasarım kuralları (kullanıcının kararları)
- Stil: **Drinkit app** esinli — kalın, yuvarlak (24–40px radius), renkli kartlar, lime `#d7f75b`, pembe `#ffb3e1`, mürekkep `#1b1b1d`, zemin `#f2f2f0`. Fontlar: Lexend Giga (başlık), Inter (metin).
- Ana sayfa ve diziler sayfası **asla tek bir karaktere/diziye odaklanmaz**; genel kalır.
- Görünüm sayfası (masaüstü ≥1025px): resim + sağ panel **aynı yükseklikte**, **sayfa kaymaz**, sadece ürün listesi kayar. "Diğer görünümler" şeridi resmin **altında** (üstüne binmez). Başlık küçük, açıklama 2 satır.
- Breadcrumb düz yazı (`Ana sayfa / Diziler / Dizi / Bölüm`), düğme gibi değil. Modalda da aynı yol + `‹ › ✕`.
- Link kopyalama: sağ üstte sadece ikon.
- **Hover'da kartlar yerinden oynamaz** (translate/rotate yok — titreme/kesilme yapıyordu). Hover = koyu çerçeve (`outline` içe), fiyat etiketi siyaha döner. Yeni hover eklerken bu kurala uy.
- Responsive: 1024px ve 640px kırılımları; grid çocuklarında `min-width:0` (taşma hatası yaşandı).
- **Kullanıcılar sitede veri ekleyemez/düzenleyemez.** Pin, ürün, karakter etiketi vb. her şey **sadece admin'den**.

## Admin
- Değişiklikler otomatik olarak tarayıcıya (localStorage) kaydedilir; site yenileyince görür. **Sadece o cihazda** kalır.
- Kalıcı/herkese görünür yapmak: admin → "Dosyaları indir" → `data.js` + `moodboard.js` → `site/` içindekilerle değiştir → commit + push.
- localStorage ~5 MB; bilgisayardan yüklenen resimler (data URL, ≤1000px JPEG) yer kaplar. Önerilen sonraki adım (kullanıcı henüz onaylamadı): admin'in GitHub API ile doğrudan repoya kaydetmesi (resimler `site/assets/`'e dosya olarak).
- Şifre yok (prototip).

## Yayın
- Repo: https://github.com/sadaaatag/insane35 (public, `main`, Pages kökten)
- Site: https://sadaaatag.github.io/insane35/  · Admin: https://sadaaatag.github.io/insane35/site/admin.html
- Güncelleme: commit + `git push` → Pages 1–2 dk'da yenilenir. Push öncesi kullanıcıya sor.
- Windows'ta `gh` PATH'te olmayabilir: `"/c/Program Files/GitHub CLI/gh.exe"`.
- Domain alınırsa: A kayıtları 185.199.108–111.153, `www` CNAME → `sadaaatag.github.io`; site ana adrese taşınmalı.

## Geliştirme ipuçları
- Python yok; dosya düzenlemelerinde Edit aracı ya da küçük `node` betikleri kullan (bash heredoc içinde `${}` / ters tırnak kaçışı bozuluyor).
- Değişiklikten sonra satır içi script'i `node --check` ile kontrol et (bir kez regex kaçışı tüm siteyi bozdu).
- Playwright ile test: sadece hash değişince sayfa yenilenmez → `?v=N` ekle. Bitince viewport'u 1536×770'e geri al. Playwright'ın kontrol ettiği pencerede dosya seçme penceresi kullanıcıya görünmez.
- Gerçek SEO için ileride: hash yerine path URL, SSR/SSG, OG etiketleri, Product structured data.
