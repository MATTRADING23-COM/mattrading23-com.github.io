# mattrading

Teknik analiz ve algoritmik strateji sitesi (Algoritma Masası): 15 dakikalıktan yıllığa mum grafikleri, EMA / SMA / Bollinger / Supertrend / RSI / MACD / Stokastik indikatörleri, kendi AL-SAT kurallarını kurup geçmiş veride test etme (backtest).

- Tek dosya: `index.html` (grafikler için lightweight-charts CDN'den yüklenir).
- Kripto verisi Binance'in herkese açık API'sinden canlı gelir (`api.binance.com`, engelliyse `data-api.binance.vision`). BIST, ABD hisseleri ve forex şimdilik örnek veridir.

## Yayın (GitHub Pages)

`main` dalına her gönderimde `.github/workflows/pages.yml` siteyi GitHub Pages'e yükler. İlk kurulum için bir kez:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Ücretsiz GitHub planında Pages yalnız **public** depolarda çalışır (Settings → General → Danger Zone → Change visibility).

Adres: `https://beriltahtali-star.github.io/mattrading/`

## Yapay zeka asistanı

Asistan paneli yalnızca Claude içinde (artifact olarak) açıldığında görünür; orada ziyaretçinin kendi Claude hesabını kullanır. Normal bir sunucuda buton gizli kalır ve site onsuz tam çalışır. Herkese açık sitede asistan istenirse, Claude API anahtarını saklayan küçük bir sunucu (backend) gerekir.

## Uyarı

Geçmiş performans gelecek garantisi değildir; site yatırım tavsiyesi vermez.
