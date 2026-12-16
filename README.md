# mattrading

Teknik analiz ve algoritmik strateji sitesi (MAT TRADING): 15 dakikalıktan yıllığa mum grafikleri, EMA / SMA / Bollinger / Supertrend / RSI / MACD / Stokastik indikatörleri, kendi AL-SAT kurallarını kurup geçmiş veride test etme (backtest).

- Sitenin yayınlanan dosyaları `public/` klasöründedir (`public/index.html` tek sayfa uygulama).
- Tek dosya: `public/index.html` (grafikler için lightweight-charts CDN'den yüklenir).
- Kripto verisi Binance'in herkese açık API'sinden canlı gelir (`api.binance.com`, engelliyse `data-api.binance.vision`). BIST, ABD hisseleri, forex ve emtia, veri vekili kurulmadıkça örnek veridir.

## Yayın (Cloudflare Pages, gizli depo)

Depo gizli (private) tutulabilsin diye site Cloudflare Pages'ten yayınlanır. Cloudflare yalnız `public/` klasörünü yayınlar; README, `worker/` ve `.github/` dışarıdan görünmez.

Cloudflare'de proje ayarı: Framework preset **None**, Build command **exit 0**, Build output directory **public**, Production branch **main**. `main` dalına her gönderimde site otomatik güncellenir.

## Eski yayın (GitHub Pages)

`main` dalına her gönderimde `.github/workflows/pages.yml` siteyi GitHub Pages'e yükler. İlk kurulum için bir kez:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Ücretsiz GitHub planında Pages yalnız **public** depolarda çalışır (Settings → General → Danger Zone → Change visibility).

Adres: `https://mattrading23-com.github.io/`

## Takip listesi, haber terminali ve bildirimler

- **Takip listesi:** Her piyasadan sembol eklenir (kripto, BIST, ABD, forex, emtia). Liste, alarmlar ve ayarlar ziyaretçinin tarayıcısında (`localStorage`) saklanır; hesap gerekmez.
- **Haber terminali:** Her sembolün arama kelimeleriyle (düzenlenebilir) son 3 günün haberleri toplanır. Kaynak, anahtar gerektirmeyen ve tarayıcıdan çağrılabilen [GDELT DOC API](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/)'dir (Türkçe / İngilizce / tüm diller). Faiz, bilanço, SEC, ETF, hack, temettü, KAP gibi anahtar kelimeler geçen başlıklar "önemli" diye işaretlenir.
- **Alarmlar:** fiyat seviyesi, günlük değişim yüzdesi, tek indikatör koşulu (ör. RSI 14, 30'u yukarı keserse) ve strateji AL/SAT sinyali. Dakikada bir kontrol edilir; indikatör ve strateji alarmları kapanmış son mumla çalışır.
- **Bildirimler:** sayfa içi uyarı + ses + tarayıcı bildirimi (`sw.js`, bildirime tıklayınca sekmeyi açar). Sayfa bir sekmede açıkken çalışır. Site tamamen kapalıyken bildirim göndermek için Web Push sunucusu (abonelikleri saklayan ve alarmları sunucuda kontrol eden bir backend) gerekir.

### İsteğe bağlı veri vekili (`worker/`)

Google Haberler ve Yahoo Finance tarayıcıdan doğrudan çağrılamaz (CORS). `worker/news-proxy.js` küçük bir Cloudflare Worker'dır; ücretsiz planda çalışır, API anahtarı istemez:

1. Cloudflare hesabı aç, `npm i -g wrangler`, `wrangler login`.
2. `cd worker && wrangler deploy` (izinli site adresi `wrangler.toml` içindeki `ALLOWED_ORIGINS`).
3. Çıkan `https://algoritma-masasi-proxy.<hesap>.workers.dev` adresini sitede **Alarmlar ve bildirimler → Veri vekili** alanına yapıştır.

Vekil kurulunca haberlere Google Haberler eklenir; BIST, ABD hisseleri, forex ve emtia grafikleri, takip listesi fiyatları ve alarmları canlı veriye geçer. Yahoo ve Google Haberler resmi API değildir; ticari kullanım için lisanslı bir veri sağlayıcı (ör. BIST için yetkili veri dağıtıcısı) düşünülmeli.

## Yapay zeka asistanı

Asistan paneli yalnızca Claude içinde (artifact olarak) açıldığında görünür; orada ziyaretçinin kendi Claude hesabını kullanır. Normal bir sunucuda buton gizli kalır ve site onsuz tam çalışır. Herkese açık sitede asistan istenirse, Claude API anahtarını saklayan küçük bir sunucu (backend) gerekir.

## Uyarı

Geçmiş performans gelecek garantisi değildir; site yatırım tavsiyesi vermez.
