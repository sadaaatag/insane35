// Look data. Edit freely — the page renders entirely from this file.
// episode: episode number of "Başkalarının Hayatı" (Star TV, Saturdays 20:00; ep1 = 26 Sep 2026).
// source: where the outfit was identified (TikTok @dizi.kombinleri carousel posted the night of the episode).
// price: number in TL (current store price when verified), or null when unknown.
// url: product page on the brand's site (or the brand's search page when the exact page couldn't be fetched).
// verified: true = product + price confirmed on the brand's official site.
// available: false = no longer sold on the brand's site -> card shows "Artık stokta yok".
// similar: { brand, name, price, image, url } — in-stock alternative shown under a sold-out product.
// scene: still from the episode. scenePosition: object-position for the crop.
// lang: language used when uppercasing the name ("tr" turns i into İ). Defaults to "en".
const SERIES = "Başkalarının Hayatı";
const TT = (id) => `https://www.tiktok.com/@dizi.kombinleri/photo/${id}`;

window.AIRED_EPISODES = 10; // 11. bölüm (final) 12 Aralık 2026

window.LOOKS = [
  // ---------------- 3. Bölüm · 10 Ekim 2026 ----------------
  {
    id: "E03-1", episode: 3, label: "Beyaz elbise", character: "", series: SERIES,
    title: "Beyaz Degaje\nYaka Elbise",
    description: "Tek omzu açık degaje yakalı, dize kadar beyaz elbise; topuz saç, taşlı küpe ve zincir askılı mini çanta.",
    scene: "assets/scene-e03-1.jpg", scenePosition: "50% 25%", source: TT("7695165471406132488"),
    products: [
      { brand: "myfidan", name: "Degaje Kısa Kollu Elbise / Beyaz", lang: "tr", price: 14499, image: "assets/p-myfidan-degaje-beyaz.jpg", imageFit: "portrait",
        url: "https://www.myfidan.com/products/degaje-kisa-kollu-elbise-3", domain: "myfidan.com", verified: true, available: false,
        similar: { brand: "myfidan", name: "Degaje Kısa Kollu Elbise / Ekru", price: 13049, image: "assets/p-myfidan-degaje-ekru.jpg",
          url: "https://www.myfidan.com/products/degaje-kisa-kollu-elbise-3" } },
    ],
  },
  {
    id: "E03-2", episode: 3, label: "Dantel ceket", character: "", series: SERIES,
    title: "Dantel Detaylı\nSüslü Düğmeli Ceket",
    description: "Hakim yakalı, askeri düğme ve kordon detaylı ekru dantel ceket; geniş paça koyu jean ve krem kemerle.",
    scene: "assets/scene-e03-2.jpg", scenePosition: "45% 20%", source: TT("7695165471406132488"),
    products: [
      { brand: "Zara", name: "Dantel Detaylı Süslü Düğmeli Ceket", lang: "tr", price: 2890, image: "assets/p-zara-dantel-ceket.jpg", imageFit: "portrait",
        url: null, domain: "zara.com", verified: false,
        similar: { brand: "Zara", name: "Romantik Dantelli Ceket", price: 2890, image: "assets/p-zara-romantik-dantel.jpg",
          url: "https://www.zara.com/tr/tr/dantelli-romantik-ceket-p08779733.html?v1=596348623" } },
    ],
  },
  {
    id: "E03-3", episode: 3, label: "Çizgili sweatshirt", character: "", series: SERIES,
    title: "Yeşil Çizgili\nSweatshirt",
    description: "Koyu yeşil zemin üzerine ince beyaz çizgili, bisiklet yaka oversize sweatshirt; gri eşofman altıyla ev sahnesi.",
    scene: "assets/scene-e03-3.jpg", scenePosition: "40% 30%", source: TT("7695165471406132488"),
    products: [
      { brand: "Bershka", name: "Çizgili Bisiklet Yaka Sweatshirt", lang: "tr", price: 1290, image: "assets/p-bershka-cizgili.jpg", imageFit: "square",
        url: "https://www.bershka.com/tr/q/%C3%A7izgili%20bisiklet%20yaka%20sweatshirt", domain: "bershka.com", verified: false },
    ],
  },
  {
    id: "E03-4", episode: 3, label: "Henley tişört", character: "", series: SERIES,
    title: "Pamuk-Keten\nHenley T-Shirt",
    description: "Açık bej, düğmeli yaka uzun kollu pamuk-keten tişört; akşam davetinde rahat bir erkek görünümü.",
    scene: "assets/scene-e03-4.jpg", scenePosition: "50% 20%", source: TT("7695165471406132488"),
    products: [
      { brand: "Zara", name: "Pamuklu Keten Düğmeli Yaka T-Shirt", lang: "tr", price: 2590, image: "assets/p-zara-henley.jpg", imageFit: "portrait",
        url: "https://www.zara.com/tr/tr/pamuklu-ve-keten-dugmeli-yaka-t-shirt-p08054344.html?v1=550434328", domain: "zara.com", verified: true, available: true },
    ],
  },
  {
    id: "E03-5", episode: 3, label: "Süet ceket", character: "", series: SERIES,
    title: "Lacivert Süet\nHakim Yaka Ceket",
    description: "Çift taraflı lacivert süet deri ceket, beyaz tişört ve zincir kolyeyle deniz kenarında.",
    scene: "assets/scene-e03-5.jpg", scenePosition: "50% 25%", source: TT("7695165471406132488"),
    products: [
      { brand: "Derimod", name: "Clint Lacivert Hakim Yaka Çift Taraflı Süet Deri Ceket", lang: "tr", price: 27999, image: "assets/p-derimod-clint.jpg", imageFit: "portrait",
        url: "https://derimod.com.tr/products/clint-erkek-lacivert-hakim-yaka-cift-tarfli-suet-deri-ceket-26sgd648110-5637146342", domain: "derimod.com.tr", verified: true, available: true },
    ],
  },
  {
    id: "E03-6", episode: 3, label: "Triko polo", character: "", series: SERIES,
    title: "Vizon Triko\nPolo T-Shirt",
    description: "Vizon tonlu kısa kollu triko polo, siyah kemer ve pantolonla. Bu renk Zara'da artık listelenmiyor; benzer model aşağıda.",
    scene: "assets/scene-e03-6.jpg", scenePosition: "45% 20%", source: TT("7695165471406132488"),
    products: [
      { brand: "Zara", name: "Regular Fit Triko Polo T-Shirt", lang: "tr", price: 2590, image: "assets/p-zara-triko-polo.jpg", imageFit: "square",
        url: null, domain: "zara.com", verified: false, available: false,
        similar: { brand: "Zara", name: "Soft Relaxed Fit Triko Polo", price: 2190, image: "assets/p-zara-soft-polo.jpg",
          url: "https://www.zara.com/tr/tr/soft-relaxed-fit-triko-polo-p05536340.html?v1=605254757" } },
    ],
  },
  {
    id: "E03-7", episode: 3, label: "Ribli hırka", character: "", series: SERIES,
    title: "Fıstık Yeşili\nRibli Hırka",
    description: "V yaka, düğmeli fıstık yeşili ribli koton hırka; ince altın kolye ve uzun dalgalı saçla.",
    scene: "assets/scene-e03-7.jpg", scenePosition: "50% 30%", source: TT("7695165471406132488"),
    products: [
      { brand: "Beymen Collection", name: "Yeşil Ribli Koton Hırka", lang: "tr", price: 4299, image: "assets/p-beymen-ribli-hirka.jpg", imageFit: "portrait",
        url: "https://www.beymen.com/tr/search?q=ye%C5%9Fil%20ribli%20koton%20h%C4%B1rka", domain: "beymen.com", verified: false },
    ],
  },

  // ---------------- 4. Bölüm · 17 Ekim 2026 ----------------
  {
    id: "E04-1", episode: 4, label: "Pembe midi", character: "", series: SERIES,
    title: "Pembe Yün\nMidi Elbise",
    description: "Kolsuz, bisiklet yaka, vücuda oturan pudra pembe yün midi elbise; sıkı topuz ve inci küpeyle.",
    scene: "assets/scene-e04-1.jpg", scenePosition: "50% 20%", source: TT("7697750402158054663"),
    products: [
      { brand: "Dolce&Gabbana", name: "Pembe Yün Midi Elbise", lang: "tr", price: 62195, image: "assets/p-dg-pembe-midi.jpg", imageFit: "portrait",
        url: "https://www.beymen.com/tr/search?q=dolce%20gabbana%20pembe%20y%C3%BCn%20midi%20elbise", domain: "beymen.com", verified: false },
    ],
  },
  {
    id: "E04-2", episode: 4, label: "Antrasit takım", character: "", series: SERIES,
    title: "Kruvaze Ceket &\nGeniş Pantolon",
    description: "Kruvaze kapanan antrasit ceket ve geniş paça pantolon; krem ipek fular ve iri gümüş küpeyle konak koridorunda.",
    scene: "assets/scene-e04-2.jpg", scenePosition: "50% 20%", source: TT("7697750402158054663"),
    products: [
      { brand: "My Best Friends", name: "Elodie Ceket", price: 18950, image: "assets/p-mbf-elodie.jpg", imageFit: "portrait",
        url: "https://www.mybestfriends.com.tr/products/elodie-ceket-mbfckt256366", domain: "mybestfriends.com.tr", verified: true, available: true },
      { brand: "My Best Friends", name: "Perks Pantolon", price: 12950, image: "assets/p-mbf-perks.jpg", imageFit: "portrait",
        url: "https://www.mybestfriends.com.tr/products/perks-pantolon-mbfpnt393101", domain: "mybestfriends.com.tr", verified: true, available: true },
    ],
  },
  {
    id: "E04-3", episode: 4, label: "Dantel korse", character: "", series: SERIES,
    title: "Dantel Korse\nGörünümlü Top",
    description: "Uzun kollu, transparan ekru dantel korse top; siyah kurdeleli inci choker ve inci küpeyle.",
    scene: "assets/scene-e04-3.jpg", scenePosition: "50% 25%", source: TT("7697750402158054663"),
    products: [
      { brand: "Zara", name: "Dantel Korse Modeli Ceket Üst", lang: "tr", price: 1990, image: "assets/p-zara-dantel-korse.jpg", imageFit: "portrait",
        url: "https://www.zara.com/tr/tr/dantel-korse-gorunumlu-top-p05039809.html?v1=600712114", domain: "zara.com", verified: true, available: true },
    ],
  },
  {
    id: "E04-4", episode: 4, label: "Polo hırka", character: "", series: SERIES,
    title: "Ekru Polo Yaka\nTriko Hırka",
    description: "Polo yakalı, düğmeli ekru triko hırka; beyaz bisiklet yaka tişört üzerine açık giyilmiş.",
    scene: "assets/scene-e04-4.jpg", scenePosition: "45% 20%", source: TT("7697750402158054663"),
    products: [
      { brand: "Mango", name: "Polo Yaka Triko Hırka", lang: "tr", price: null, image: "assets/p-mango-polo-hirka.jpg", imageFit: "square",
        url: "https://shop.mango.com/tr/tr/search?q=polo%20yaka%20triko%20h%C4%B1rka", domain: "mango.com", verified: false },
    ],
  },
  {
    id: "E04-5", episode: 4, label: "Kriket kazak", character: "", series: SERIES,
    title: "Örgü Detaylı\nKriket Kazak",
    description: "Lacivert ve açık mavi şerit detaylı, V yaka ekru saç örgü kazak; altında mavi gömlek yakası.",
    scene: "assets/scene-e04-5.jpg", scenePosition: "45% 25%", source: TT("7697750402158054663"),
    products: [
      { brand: "Mango", name: "Örgü Detaylı Triko Kazak", lang: "tr", price: 1999.99, image: "assets/p-mango-orgu-kazak.jpg", imageFit: "square",
        url: "https://shop.mango.com/tr/tr/search?q=%C3%B6rg%C3%BC%20detayl%C4%B1%20triko%20kazak", domain: "mango.com", verified: false },
    ],
  },
  {
    id: "E04-6", episode: 4, label: "Gri kazak", character: "", series: SERIES,
    title: "Açık Gri\nPamuk Triko Kazak",
    description: "Waffle örgülü açık gri bisiklet yaka kazak, altında siyah tişört; bahçe sahnesi.",
    scene: "assets/scene-e04-6.jpg", scenePosition: "40% 20%", source: TT("7697750402158054663"),
    products: [
      { brand: "Mango", name: "%100 Pamuklu Orta Kalınlıkta Triko Kazak", lang: "tr", price: 2699.99, image: "assets/p-mango-pamuk-kazak.jpg", imageFit: "square",
        url: "https://shop.mango.com/tr/tr/search?q=%25100%20pamuklu%20orta%20kal%C4%B1nl%C4%B1kta%20triko%20kazak", domain: "mango.com", verified: false },
    ],
  },

  // ---------------- 8. Bölüm · 21 Kasım 2026 ----------------
  {
    id: "E08-1", episode: 8, label: "Kırmızı kaban", character: "Hülya", series: SERIES,
    title: "Kırmızı Yün Kaban\n& Polo Body",
    description: "Kruvaze kırmızı yün kaban, altında vatkalı polo yaka kırmızı body; kalp küpe, kroko çanta, kedi göz güneş gözlüğü ve uzun siyah eldivenlerle baştan sona kırmızı.",
    scene: "assets/scene-e08-1.jpg", scenePosition: "50% 30%", source: TT("7710755944107396360"),
    products: [
      { brand: "PCFG", name: "Kadın Kırmızı Yün Kaban", lang: "tr", price: 26000, image: "assets/p-pcfg-kaban.jpg", imageFit: "portrait",
        url: "https://thisispcfg.com/products/kadin-kirmizi-yun-kaban", domain: "thisispcfg.com", verified: true, available: true },
      { brand: "Love On Friday", name: "Coletta Vatkalı Polo Yaka Body — Kırmızı", lang: "tr", price: 3589, image: "assets/p-lof-coletta-kirmizi.jpg", imageFit: "portrait",
        url: "https://love-onfriday.com/products/coletta-vatkali-polo-yaka-body-kirmizi", domain: "love-onfriday.com", verified: true, available: true },
      { brand: "Mer's", name: "Everglow Küpe", lang: "tr", price: 16155, image: "assets/p-mers-everglow.jpg", imageFit: "square",
        url: "https://mers.com.tr/products/everglow-2", domain: "mers.com.tr", verified: false, available: true },
      { brand: "Liores", name: "LEO — Black Croc", price: 12900, image: "assets/p-liores-leo.jpg", imageFit: "square",
        url: "https://lioresofficial.com/products/leo-black-croc", domain: "lioresofficial.com", verified: true, available: true },
      { brand: "Bottega Veneta", name: "BV1368S Güneş Gözlüğü", lang: "tr", price: null, image: "assets/p-bottega-1368s.jpg", imageFit: "square",
        url: null, domain: null, verified: false },
    ],
  },
  {
    id: "E08-2", episode: 8, label: "İpek gömlek", character: "", series: SERIES,
    title: "Kırık Beyaz İpek\nGömlek & Yılan Deri",
    description: "Kırık beyaz saten ipek gömlek, altın tokalı siyah kemer ve yılan desenli deri pantolon; yüksek at kuyruğu.",
    scene: "assets/scene-e08-2.jpg", scenePosition: "50% 20%", source: TT("7710755944107396360"),
    products: [
      { brand: "Parlaque", name: "Kırık Beyaz İpek Gömlek", lang: "tr", price: 13500, image: "assets/p-parlaque-kirik-beyaz.jpg", imageFit: "portrait",
        url: "https://parlaquestudio.com/products/kirik-beyaz-i%CC%87pek-gomlek", domain: "parlaquestudio.com", verified: true, available: true },
      { brand: "FE", name: "Desenli Deri Blazer & Pantolon Takım", lang: "tr", price: 7000, image: "assets/p-fe-yilan-takim.jpg", imageFit: "portrait",
        url: null, domain: null, verified: false },
    ],
  },
  {
    id: "E08-3", episode: 8, label: "Tüvit ceket", character: "", series: SERIES,
    title: "Mor Tüvit\nİnci Düğmeli Ceket",
    description: "İnci düğmeli mor-kırmızı tüvit ceket, sivri yakalı beyaz gömlekle.",
    scene: "assets/scene-e08-3.jpg", scenePosition: "45% 25%", source: TT("7710755944107396360"),
    products: [
      { brand: "Je'Sera", name: "Sirene Tweed Jacket", price: 8250, image: "assets/p-jesera-sirene.jpg", imageFit: "portrait",
        url: "https://www.shopjesera.com/sirene-tweed-jacket", domain: "shopjesera.com", verified: true, available: true },
    ],
  },
  {
    id: "E08-4", episode: 8, label: "Denim takım", character: "", series: SERIES,
    title: "Koyu Denim\nCeket & Pantolon",
    description: "Dalgalı etek ucu ve altıgen altın düğmeli kısa indigo denim ceket, aynı kumaştan yüksek bel pantolonla.",
    scene: "assets/scene-e08-4.jpg", scenePosition: "45% 25%", source: TT("7710755944107396360"),
    products: [
      { brand: "Selyns", name: "Solena Ceket", lang: "tr", price: 12900, image: "assets/p-selyns-solena.jpg", imageFit: "portrait",
        url: "https://selyns.com/products/solena-ceket", domain: "selyns.com", verified: true, available: true },
      { brand: "Selyns", name: "Lumina Pantolon", lang: "tr", price: 11900, image: "assets/p-selyns-lumina.jpg", imageFit: "portrait",
        url: "https://selyns.com/products/lumina-pantolon", domain: "selyns.com", verified: true, available: true },
    ],
  },
  {
    id: "E08-5", episode: 8, label: "Antrasit kazak", character: "", series: SERIES,
    title: "Antrasit Bisiklet\nYaka Kazak",
    description: "Melanj dokulu antrasit bisiklet yaka erkek kazağı, koyu pantolonla mutfak sahnesi.",
    scene: "assets/scene-e08-5.jpg", scenePosition: "45% 20%", source: TT("7710755944107396360"),
    products: [
      { brand: "Ted Baker", name: "Antrasit Bisiklet Yaka Kazak", lang: "tr", price: 11995, image: "assets/p-tedbaker-kazak.jpg", imageFit: "portrait",
        url: "https://tedbaker.com.tr/erkek-antrasit-antrasit-bisiklet-yaka-kazak-tbfw26mkni013108-p", domain: "tedbaker.com.tr", verified: true, available: true },
    ],
  },
  {
    id: "E08-6", episode: 8, label: "Kısa kaban", character: "", series: SERIES,
    title: "Kruvaze Kısa\nKaşe Kaban",
    description: "Greige kruvaze kısa kaşe kaban, açık mavi üst, düz paça jean ve taba süet çantayla parkta.",
    scene: "assets/scene-e08-6.jpg", scenePosition: "50% 25%", source: TT("7710755944107396360"),
    products: [
      { brand: "DeFacto", name: "Regular Fit Kruvaze Kısa Kaşe Kaban", lang: "tr", price: 1999.99, image: "assets/p-defacto-kaban.jpg", imageFit: "square",
        url: "https://www.defacto.com.tr/regular-fit-kruvaze-kisa-kase-kaban-3435236", domain: "defacto.com.tr", verified: false },
    ],
  },
  {
    id: "E08-7", episode: 8, label: "Gri hırka", character: "", series: SERIES,
    title: "Gri Yün-Alpaka\nPolo Yaka Hırka",
    description: "Polo yakalı, düğmeli gri yün-alpaka hırka, lacivert tişört üzerine.",
    scene: "assets/scene-e08-7.jpg", scenePosition: "45% 20%", source: TT("7710755944107396360"),
    products: [
      { brand: "Mango", name: "Yün ve Alpaka Karışımlı Hırka", lang: "tr", price: 3999.99, image: "assets/p-mango-alpaka-hirka.jpg", imageFit: "square",
        url: "https://shop.mango.com/tr/tr/c/erkek/h%C4%B1rka-ve-kazak/h%C4%B1rka/888dd86a", domain: "mango.com", verified: false },
    ],
  },

  // ---------------- 9. Bölüm · 28 Kasım 2026 ----------------
  {
    id: "E09-1", episode: 9, label: "Kırmızı elbise", character: "", series: SERIES,
    title: "Kırmızı Şal\nDetaylı Elbise",
    description: "Kısa kollu, bisiklet yaka kırmızı mini elbise; omuzdan dökülen uzun şal paneliyle davet salonunda.",
    scene: "assets/scene-e09-1.jpg", scenePosition: "50% 25%", source: TT("7713349698932837633"),
    products: [
      { brand: "Selma Çilek", name: "Nyx Kırmızı Elbise", lang: "tr", price: 17000, image: "assets/p-selmacilek-nyx.jpg", imageFit: "portrait",
        url: "https://www.selmacilek.com/products/nyx-kirmizi-elbise", domain: "selmacilek.com", verified: true, available: true },
    ],
  },
  {
    id: "E09-2", episode: 9, label: "Beyaz body", character: "", series: SERIES,
    title: "Beyaz Body &\nBordo Kroko Etek",
    description: "Vatkalı beyaz body, kemerli bordo timsah desenli etek; aynı bölümde yeşil saten pijama takımıyla ev sahnesi.",
    scene: "assets/scene-e09-2.jpg", scenePosition: "50% 30%", source: TT("7713349698932837633"),
    products: [
      { brand: "Love On Friday", name: "Colette Vatkalı Body — Beyaz", lang: "tr", price: 3389, image: "assets/p-lof-colette-beyaz.jpg", imageFit: "portrait",
        url: "https://love-onfriday.com/products/colette-vatkali-body-beyaz", domain: "love-onfriday.com", verified: false, available: true },
      { brand: "İpekyol", name: "Timsah Derisi Görünümlü Etek — Bordo", lang: "tr", price: 4799.2, image: "assets/p-ipekyol-timsah-etek.jpg", imageFit: "portrait",
        url: "https://www.ipekyol.com.tr/urun/bordo-timsah-derisi-gorunumlu-etek", domain: "ipekyol.com.tr", verified: true },
      { brand: "Victoria's Secret", name: "Signature Saten Oversize Pijama Takımı", lang: "tr", price: 6850, image: "assets/p-vs-saten-pijama.jpg", imageFit: "portrait",
        url: "https://www.victoriassecret.com.tr/victoria-s-secret-signature-saten-oversize-pijama-takimi-VS27229639", domain: "victoriassecret.com.tr", verified: false },
    ],
  },
  {
    id: "E09-3", episode: 9, label: "Hardal gömlek", character: "", series: SERIES,
    title: "Hardal İpek Gömlek\n& Bordo Palto",
    description: "Hardal saten ipek gömlek, taba kroko kemer ve krem geniş pantolon; dışarıda uzun bordo kaşmir palto.",
    scene: "assets/scene-e09-3.jpg", scenePosition: "50% 25%", source: TT("7713349698932837633"),
    products: [
      { brand: "Parlaque", name: "Hardal İpek Gömlek", lang: "tr", price: 13500, image: "assets/p-parlaque-hardal.jpg", imageFit: "portrait",
        url: "https://parlaquestudio.com/products/hardal-ipek-gomlek", domain: "parlaquestudio.com", verified: true, available: true },
      { brand: "Network", name: "Limited Bordo Kaşmir ve Yün Karışımlı Palto", lang: "tr", price: 40999, image: "assets/p-network-palto.jpg", imageFit: "portrait",
        url: "https://www.network.com.tr/limited-bordo-kasmir-ve-yun-karisimli-palto-p-224924", domain: "network.com.tr", verified: true, available: true },
    ],
  },
  {
    id: "E09-4", episode: 9, label: "Pötikare blazer", character: "", series: SERIES,
    title: "Pötikare Kruvaze\nBlazer",
    description: "Lacivert-ekru pötikare kruvaze blazer, fiyonk yakalı beyaz bluz ve koyu jeanle. Pötikare model markanın güncel listesinde bulunamadı.",
    scene: "assets/scene-e09-4.jpg", scenePosition: "50% 25%", source: TT("7713349698932837633"),
    products: [
      { brand: "Yargıcı", name: "Regular Ceket Yaka Uzun Kol Ceket — Pötikare", lang: "tr", price: 3999.96, image: "assets/p-yargici-potikare.jpg", imageFit: "square",
        url: "https://www.yargici.com/lacivert-regular-ceket-yaka-uzun-kol-ceket-p-418025", domain: "yargici.com", verified: false },
    ],
  },
  {
    id: "E09-5", episode: 9, label: "Lacivert kazak", character: "", series: SERIES,
    title: "Çizgili Yakalı\nKazak & Kırmızı Jean",
    description: "Kırmızı-krem-kahve çizgili yakalı, kahve düğme patlı lacivert triko kazak; kırmızı relaxed jeanle.",
    scene: "assets/scene-e09-5.jpg", scenePosition: "50% 25%", source: TT("7713349698932837633"),
    products: [
      { brand: "Zara", name: "Yakası Çizgili Triko Kazak", lang: "tr", price: 1890, image: "assets/p-zara-yaka-kazak.jpg", imageFit: "square",
        url: "https://www.zara.com/tr/tr/search?searchTerm=yaka%20detayl%C4%B1%20triko%20kazak", domain: "zara.com", verified: false },
      { brand: "Zara", name: "ZW Collection Mid-Waist Relaxed Jean — Kırmızı", lang: "tr", price: 2190, image: "assets/p-zara-kirmizi-jean.jpg", imageFit: "portrait",
        url: "https://www.zara.com/tr/tr/search?searchTerm=relaxed%20jean%20k%C4%B1rm%C4%B1z%C4%B1", domain: "zara.com", verified: false },
    ],
  },
  {
    id: "E09-6", episode: 9, label: "Jakarlı kazak", character: "", series: SERIES,
    title: "Jakarlı Peplum\nKazak",
    description: "Gri-siyah fair isle jakarlı peplum kazak; kahvaltı masası sahnesi.",
    scene: "assets/scene-e09-6.jpg", scenePosition: "50% 25%", source: TT("7713349698932837633"),
    products: [
      { brand: "Stradivarius", name: "Jakarlı Kumaş Peplum Kazak", lang: "tr", price: 1990, image: "assets/p-stradi-jakarli.jpg", imageFit: "square",
        url: "https://www.stradivarius.com/tr/search?term=jakarl%C4%B1%20peplum%20kazak", domain: "stradivarius.com", verified: false },
    ],
  },
  {
    id: "E09-7", episode: 9, label: "Çizgili hırka", character: "", series: SERIES,
    title: "Çizgili Hırka &\nKadife Blazer",
    description: "Altın düğmeli, lacivert çizgili kırık beyaz kısa kollu hırka; başka bir sahnede yeşil ipek fularlı bordo kadife blazer.",
    scene: "assets/scene-e09-7.jpg", scenePosition: "50% 25%", source: TT("7713349698932837633"),
    products: [
      { brand: "Beymen Club", name: "Kırık Beyaz Lacivert Çizgili Hırka", lang: "tr", price: 5295, image: "assets/p-beymen-cizgili-hirka.jpg", imageFit: "portrait",
        url: "https://www.beymen.com/tr/p_beymen-club-kirik-beyaz-lacivert-cizgili-hirka_1867444", domain: "beymen.com", verified: true, available: true },
      { brand: "Mango", name: "Kadife Blazer Ceket — Bordo", lang: "tr", price: 4699.99, image: "assets/p-mango-kadife-blazer.jpg", imageFit: "square",
        url: "https://shop.mango.com/tr/tr/search?q=kadife%20blazer", domain: "mango.com", verified: false },
    ],
  },
  {
    id: "E09-8", episode: 9, label: "Bordo mini", character: "", series: SERIES,
    title: "Bordo Dik Yaka\nMini Elbise",
    description: "Dik yakalı, kolsuz bordo mini elbise; koltukta oturma sahnesi.",
    scene: "assets/scene-e09-8.jpg", scenePosition: "50% 15%", source: TT("7713349698932837633"),
    products: [
      { brand: "Dilvin", name: "Dik Yaka Kolsuz Mini Elbise — Bordo", lang: "tr", price: 459.99, image: "assets/p-dilvin-bordo-mini.jpg", imageFit: "portrait",
        url: "https://www.dilvin.com.tr/91238-dik-yaka-kolsuz-mini-elbise-bordo", domain: "dilvin.com.tr", verified: false },
    ],
  },

  // ---------------- 10. Bölüm · 5 Aralık 2026 ----------------
  {
    id: "E10-1", episode: 10, label: "Kırmızı takım", character: "", series: SERIES,
    title: "Kırmızı Kemerli\nBlazer Takım",
    description: "Kemer detaylı, vatkalı kırmızı blazer ve paçası drapeli dar pantolon — ikisi de PCFG Your *itch koleksiyonundan.",
    scene: "assets/scene-e10-1.jpg", scenePosition: "50% 20%", source: TT("7715943873238945032"),
    products: [
      { brand: "PCFG", name: "Your *itch Fit Kesim Blazer Ceket", lang: "tr", price: 25030, image: "assets/p-pcfg-blazer.jpg", imageFit: "portrait",
        url: "https://thisispcfg.com/products/your-itch-fit-kesim-blazer-ceket-kirmizi", domain: "thisispcfg.com", verified: true, available: true },
      { brand: "PCFG", name: "Your *itch Drapeli Pantolon", lang: "tr", price: 21660, image: "assets/p-pcfg-pant.jpg", imageFit: "portrait",
        url: "https://thisispcfg.com/products/your-itch-drapeli-pantolon-kirmizi", domain: "thisispcfg.com", verified: true, available: true },
    ],
  },
  {
    id: "E10-2", episode: 10, label: "Siyah elbise", character: "", series: SERIES,
    title: "Siyah Drapeli\nAsimetrik Elbise",
    description: "Geniş askılı, U yaka, beli drapeli asimetrik siyah elbise. Topuz saç ve inci küpeyle sade bir akşam görünümü.",
    scene: "assets/scene-e10-2.jpg", scenePosition: "50% 25%", source: TT("7715943873238945032"),
    products: [
      { brand: "My Best Friends", name: "Venus Elbise", lang: "tr", price: 15950, image: "assets/p-mbf-venus.jpg", imageFit: "portrait",
        url: "https://www.mybestfriends.com.tr/products/venus-elbise-mbfelb574101", domain: "mybestfriends.com.tr", verified: true, available: true },
    ],
  },
  {
    id: "E10-3", episode: 10, label: "Kürk yelek", character: "", series: SERIES,
    title: "Kürk Detaylı\nNakışlı Süet Yelek",
    description: "Karamel tonlu süet yelek; kenarları kürk, önü ve sırtı el nakışı yaprak motifli. Beyaz balıkçı yaka ile katmanlanmış.",
    scene: "assets/scene-e10-3.jpg", scenePosition: "30% 30%", source: TT("7715943873238945032"),
    products: [
      { brand: "Salta", name: "Kürk Detaylı Nakışlı Süet Yelek", lang: "tr", price: 51950, image: "assets/p-salta-yelek.jpg", imageFit: "portrait",
        url: "https://salta.club/products/kurk-detayli-nakisli-suet-yelek-karamel", domain: "salta.club", verified: true, available: true },
    ],
  },
  {
    id: "E10-4", episode: 10, label: "Kürk yakalı ceket", character: "", series: SERIES,
    title: "Kürk Yakalı\nÖrgü Ceket & Polo",
    description: "Çıkarılabilir suni kürk yakalı, püskül kenarlı ekru örgü ceket; başka bir sahnede çizgili triko polo. İkisi de Zara.",
    scene: "assets/scene-e10-4.jpg", scenePosition: "50% 30%", source: TT("7715943873238945032"),
    products: [
      { brand: "Zara", name: "Çıkarılabilir Suni Kürk Detaylı Katlı Yakalı Örgü Ceket", lang: "tr", price: 3290, image: "assets/p-zara-kurk-ceket.jpg", imageFit: "square",
        url: "https://www.zara.com/tr/tr/cikarilabilir-suni-kurk-yakali-orgu-ceket-p02142298.html", domain: "zara.com", verified: true, available: true },
      { brand: "Zara", name: "Kısa Kollu Çizgili Triko Polo", lang: "tr", price: 1690, image: "assets/p-zara-polo.jpg", imageFit: "square",
        url: "https://www.zara.com/tr/tr/search?searchTerm=k%C4%B1sa%20kollu%20%C3%A7izgili%20triko%20polo", domain: "zara.com", verified: false },
    ],
  },
  {
    id: "E10-5", episode: 10, label: "Asimetrik bluz", character: "", series: SERIES,
    title: "Siyah Asimetrik\nVatkalı Bluz",
    description: "Hakim yaka, derin V yırtmaç, vatkalı omuz ve asimetrik etek ucu. Siyah renk (N27KN6265-0002) markanın sitesinden kalkmış; ekru rengi hâlâ satışta.",
    scene: "assets/scene-e10-5.jpg", scenePosition: "50% 20%", source: TT("7715943873238945032"),
    products: [
      { brand: "Nocturne", name: "Asimetrik Detaylı Vatkalı Bluz — Siyah", lang: "tr", price: 7999, image: "assets/p-noct-6265-siyah.jpg", imageFit: "square",
        url: "https://www.nocturne.com.tr/6265-bluz_125614", domain: "nocturne.com.tr", verified: true, available: false,
        similar: { brand: "Nocturne", name: "Asimetrik Detaylı Vatkalı Bluz — Ekru", price: 7999, image: "assets/p-noct-6265-ekru.jpg",
          url: "https://www.nocturne.com.tr/6265-bluz_125614" } },
    ],
  },
  {
    id: "E10-6", episode: 10, label: "Saks mavi bluz", character: "", series: SERIES,
    title: "Saks Mavisi\nŞal Yakalı Bluz",
    description: "Şal yakalı saks mavisi viskoz bluz, el yapımı böcek motifli turuncu zirkon küpeyle.",
    scene: "assets/scene-e10-6.jpg", scenePosition: "40% 30%", source: TT("7715943873238945032"),
    products: [
      { brand: "H&M", name: "Şal Yakalı Viskoz Bluz", lang: "tr", price: 2299, image: "assets/p-hm-sal-bluz.jpg", imageFit: "portrait",
        url: "https://www2.hm.com/tr_tr/search-results.html?q=%C5%9Fal%20yakal%C4%B1%20viskoz%20bluz", domain: "hm.com", verified: false },
      { brand: "MA Atölye", name: "Lunaria El Yapımı Böcek Motifli Turuncu Zirkon Taşlı Küpe", lang: "tr", price: 1550, image: "assets/p-ma-lunaria.jpg", imageFit: "square",
        url: "https://atolyema.com/lunaria-el-yapimi-bocek-motifli-turuncu-zirkon-tasli-kupe", domain: "atolyema.com", verified: true, available: true },
    ],
  },
  {
    id: "E10-7", episode: 10, label: "İnci kolye", character: "", series: SERIES,
    title: "Ekru Triko &\nUzun İnci Kolye",
    description: "Tek omuz düşük ekru triko üzerine markazit taş detaylı uzun doğal inci kolye.",
    scene: "assets/scene-e10-7.jpg", scenePosition: "50% 30%", source: TT("7715943873238945032"),
    products: [
      { brand: "MA Atölye", name: "Sorella Markazit Taş Detaylı Doğal İnci Kolye", lang: "tr", price: 6500, image: "assets/p-ma-sorella.jpg", imageFit: "square",
        url: "https://atolyema.com/sorella-markazit-tas-detayli-dogal-inci-kolye", domain: "atolyema.com", verified: true, available: true },
    ],
  },
  {
    id: "E10-8", episode: 10, label: "Trençkot kaban", character: "", series: SERIES,
    title: "Kruvaze\nTrençkot Kaban",
    description: "Apoletli, rüzgarlık detaylı uzun kruvaze kaşe kaban.",
    scene: "assets/scene-e10-8.jpg", scenePosition: "45% 25%", source: TT("7715943873238945032"),
    products: [
      { brand: "Manuka", name: "Premium Kruvaze Trençkot Kaşe Kaban", lang: "tr", price: 5499.9, image: "assets/p-manuka-trench.jpg", imageFit: "portrait",
        url: "https://www.manuka.com.tr/premium-kruvaze-trench-kase-kaban-bej", domain: "manuka.com.tr", verified: true, available: true },
    ],
  },
  {
    id: "E10-9", episode: 10, label: "Lacivert saten", character: "", series: SERIES,
    title: "Lacivert Drapeli\nSaten Elbise",
    description: "Dik yakalı, yanı drapeli, uzun kollu lacivert saten mini elbise.",
    scene: "assets/scene-e10-9.jpg", scenePosition: "50% 30%", source: TT("7715943873238945032"),
    products: [
      { brand: "Mango", name: "Drapeli Saten Elbise", lang: "tr", price: 2299.99, image: "assets/p-mango-saten.jpg", imageFit: "portrait",
        url: "https://shop.mango.com/tr/tr/search?q=drapeli%20saten%20elbise", domain: "mango.com", verified: false },
    ],
  },
];
