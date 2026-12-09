# insane3.5

Yaradılıb: 2026-12-08

## Məqsəd
Instagram-dakı "serial kıyafetleri" postlarını sayta çevirmək: solda serialdan real səhnə, sağda geyimlərin mağaza şəkilləri, qiymətləri və linkləri.

## Sayt (`site/`)
- `index.html`, `styles.css`, `app.js` — sadə HTML/CSS/JS, build lazım deyil.
- `data.js` — bütün look-lar (B1–B4) və məhsullar buradadır. Yeni look əlavə etmək üçün bu faylı redaktə edin.
- `assets/` — səhnə kəsimləri (postlardan) və rəsmi saytlardan götürülmüş məhsul şəkilləri.

### İşə salmaq
```
node _tools/serve.js
```
Sonra brauzerdə: http://127.0.0.1:8765/site/

`site/index.html` faylını birbaşa iki kliklə də açmaq olar.

## Digər qovluqlar
- `_ref/` — istinad şəkilləri və müqayisə ekran şəkilləri (saytın işləməsi üçün lazım deyil).
- `_tools/serve.js` — lokal server (yalnız inkişaf üçün; `/__save` endpoint-i `site/assets`-ə şəkil yazır).
