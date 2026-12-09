// Admin panelinde yapılan değişiklikler tarayıcıda saklanır ve dosyalardaki verinin yerine geçer.
// Kalıcı yapmak için admin > "Dosyaları indir" ile data.js / moodboard.js dosyalarını değiştir.
(() => {
  try {
    const d = JSON.parse(localStorage.getItem("insane35:db") || "null");
    if (!d) return;
    if (d.looks) window.LOOKS = d.looks;
    if (d.pins) window.PINS = d.pins;
    if (d.series) window.SERIES_LIST = d.series;
    if (d.cast) window.CAST_LIST = d.cast;
    if (d.aired) window.AIRED_EPISODES = d.aired;
  } catch (e) { console.warn("admin verisi okunamadı", e); }
})();
