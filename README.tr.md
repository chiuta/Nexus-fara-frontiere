# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Durum:** kararlı (2.2.0). API anahtarlarının isteğe bağlı parola ile şifrelenmesi yenidir ve **üçüncü bir taraf tarafından denetlenmemiştir**.

**Çevrimdışı:** hayır. Arayüz ilk ziyaretten sonra çevrimdışı yüklenir, ancak her mesaj için seçilen sağlayıcıya (veya Ollama gibi yerel bir uç noktaya) ağ bağlantısı gerekir.

Tek bir HTML dosyasında kişisel bir yapay zekâ sohbet merkezi: tarayıcıdan doğrudan Anthropic, OpenAI, Google veya OpenAI uyumlu bir uç noktayla konuşursunuz. **Çevrimdışı bir uygulama değildir** ve anahtarlarınız tarayıcıda, varsayılan olarak şifrelenmeden durur (2.2.0'dan beri isteğe bağlı parola şifrelemesi vardır) — "Gizlilik ve ağ" bölümünü okuyun.

**Canlı uygulama:** https://chiuta.github.io/Nexus-fara-frontiere/

![Ekran görüntüsü (örnek konuşma)](screenshot.en.png)

## Nedir

Kendi sunucusu olmayan bir sohbet istemcisi: sayfanın arka ucu yoktur, hesap gerektirmez ve telemetri göndermez. Kendi API anahtarlarınızı girersiniz ve istekler doğrudan tarayıcınızdan seçilen sağlayıcıya gider. Ağ olmadan ve anahtar olmadan hiçbir modelle konuşamazsınız.

## Özellikler

Kodda doğrulanmıştır ve "test" yazan yerlerde, **sahte (mock)** yanıtlarla başsız bir tarayıcıda (Chromium/Playwright) doğrulanmıştır — sağlayıcıların API'lerine karşı gerçek çağrılar yapmadım.

- **Ajan akışları (2.0):** ⛓ Akışlar bölümünde bir adım zinciri (model talimatı, yerel araç, yeniden deneme/durdurma/uyarı ile denetim) oluşturur, yerelde adım adım çalıştırır ve eksiksiz bir günlük (.md olarak dışa aktarılabilir) alırsınız. Sınırlar: 12 adım, 20 model çağrısı, 3 yeniden deneme. Paylaşılabilir JSON şablonları (anahtarsız). Talimat adımları metni mevcut konuşmanın sağlayıcısına gönderir; araçlar ve denetimler tarayıcıda kalır.
- Dört sağlayıcı: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) ve "Özel" (OpenAI uyumlu herhangi bir uç nokta: Ollama, LM Studio, OpenRouter vb.).
- Anthropic ve OpenAI/uyumlu uç noktalar için SSE akışı (test). **Google akış yapmaz**: yanıt sonunda bütün olarak görünür.
- "Durdur" düğmesi (isteği iptal eder; kısmi metin kalır, "durduruldu" olarak işaretlenir) ve 5 dakika boyunca hiç yanıt gelmezse otomatik iptal.
- Ajanlar (kişilikler): Genel, Kod, Cowork, Araştırma + kendi ajanlarınız (ad, sistem istemi, sağlayıcı, model). **"Kod" ve "Cowork" yalnızca kişiliklerdir**: API'deki herkese açık modellerin üzerine kurulan sistem istemleridir, Codex veya Claude Cowork ürünleriyle entegrasyon değildir.
- Kendi asgari Markdown'ı: başlıklar, listeler, kalın/italik, satır içi kod ve kod blokları ("Kopyala" ile), `http(s)` bağlantıları. Tablo yok, görsel yok. Yanıtlardaki her HTML metin olarak gösterilir; `![](…)` görselleri yüklenmez, dolayısıyla bir yanıt üçüncü taraflara istek tetikleyemez (şu yüklerle test edildi: `<img onerror>`, `javascript:`, ham HTML, `<script>`, `<svg onload>`, `<iframe>`).
- `localStorage` içinde birden fazla konuşma, düzenlenebilir başlık, silme; başlığa ve metne göre kenar çubuğu araması (aksan ve büyük/küçük harf duyarsız).
- "⇩ MD" geçerli konuşmayı Markdown dosyası olarak kaydeder (anahtarsız; metinde geçen bir anahtar maskelenir); yazdırma (Ctrl+P) yalnızca geçerli konuşmayı, beyaz arka planda üretir.
- JSON dışa/içe aktarma (konuşmalar ve ajanlar, **anahtarsız**), içe aktarılan dosyanın temizlenmesiyle birlikte.
- Model listesi düzenlenebilir ve anahtarınızla sağlayıcının API'sinden yeniden yüklenebilir.
- Sağlayıcı başına "Anahtarı sil" ve "Tüm yerel verileri sil".
- İlk kullanım yönlendirmesi: boş durum, eksik API anahtarına işaret eder ve bir düğmeden Ayarlar'ı açar; anahtar eksikse yazılan metin kaybolmaz.
- 401, 403, 404, 429 (sağlayıcı sunuyorsa `Retry-After` ile), 5xx, akışın ortasındaki hatalar ve ağ/CORS/CSP için açık hata iletileri (test).

## Kullanım kılavuzu

1. Sayfayı (veya yerelde `index.html` dosyasını) açın ve **⚙ Ayarlar**'a basın.
2. En üstteki uyarıyı okuyun, ardından istediğiniz sağlayıcının API anahtarını yapıştırın ("göster" düğmesi anahtarı gösterir). Harcama sınırı olan özel bir anahtar kullanın.
3. **Bağlantıyı sına**'ya basın (asgari bir istek yapar ve ilk metin parçasında iptal eder).
4. Önerilen model adı artık yoksa **Model listesini güncelle**'ye basın veya adı doğrudan "Model" alanına yazın.
5. Ayarlar'ı kapatın, **+ Yeni konuşma**'ya basın, üst çubuktan ajanı, sağlayıcıyı ve modeli seçin ve mesajı yazın (Enter gönderir, Shift+Enter yeni satır).
6. **Durdur** devam eden bir yanıtı keser.
7. **Dışa aktar** konuşmaları ve ajanları bir JSON dosyasına kaydeder; **İçe aktar** bir dosyadan onları ekler (yerine koymaz). Yalnızca güvendiğiniz dosyaları içe aktarın: içe aktarılan bir ajanın istemi modelin yanıtlarını etkiler.

## Gizlilik ve ağ

**Tarayıcıda kalanlar**
- `localStorage`: konuşmalar, ajanlar, ayarlar ve **API anahtarları, düz metin olarak (şifrelenmemiş)**. `localStorage` engelliyse veya doluysa (ör. gizli mod), uygulama bellekte çalışır ve hiçbir şeyin kaydedilmediği konusunda sizi uyarır.
- Anahtarları tarayıcı profiline erişimi olan herkes, kötü amaçlı eklentiler veya olası bir XSS okuyabilir. Alınan önlemler: CSP (aşağıda), yanıtlardaki tüm içerik kaçışlanır, içe aktarma temizlenir. Bunlar riski ortadan kaldırmaz: uygulamayı herkese açık/paylaşılan bilgisayarlarda kullanmayın, özel anahtarlar kullanın ve şüphe durumunda iptal edin.
- Dışa aktarma anahtar içermez (doğrulandı; kaydedilmiş bir anahtar yine de bir konuşmanın metninde geçiyorsa dışa aktarırken maskelenir). Dışa aktarılan konuşmalar yazdığınız her şeyi içerebilir.

**Tarayıcıdan ne ve nereye çıkar** (yalnızca mesaj gönderdiğinizde, bağlantıyı sınadığınızda veya model listesini güncellediğinizde)
- Anthropic: `https://api.anthropic.com/v1/messages` ve `/v1/models`. Anahtar `x-api-key` başlığında gider.
- OpenAI: `https://api.openai.com/v1/chat/completions` ve `/v1/models`. `Authorization: Bearer …` başlığı.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` ve `/v1beta/models`. Anahtar `x-goog-api-key` başlığında gider (URL'de değil).
- Özel: URL'niz + `/v1/chat/completions` ve `/v1/models`; bir anahtar belirlediyseniz o URL'ye Bearer olarak gider. `http://` yalnızca `localhost`/`127.0.0.1` için kabul edilir.
- Her mesajla sağlayıcıya şunlar gönderilir: anahtar, ajanın sistem istemi ve konuşma geçmişi (son 100 mesaj, en fazla ~300.000 karakter; kısaltılırsa uygulama size bildirir). Seçilen sağlayıcının veri politikaları geçerlidir.
- Başka sunucu yoktur: telemetri, CDN, harici yazı tipi veya betik yok. Yanıtlardaki bağlantılar yalnızca tıklamayla açılır (`noopener noreferrer`) ve sayfa `referrer: no-referrer` ister.

**`anthropic-dangerous-direct-browser-access` başlığı**: Anthropic API'si, bir web sayfasındaki anahtarın riskli olması nedeniyle tarayıcıdan gelen CORS çağrılarını varsayılan olarak reddeder. Başlık, bu riski kabul ettiğinizin açık onayıdır. Uygulama bunu gönderir, çünkü aksi hâlde tek bir HTML dosyasından Anthropic ile konuşamaz.

**Content-Security-Policy** (`<meta>` içinde): betiklere yalnızca sayfa betiğinin özetine (hash) göre izin verilir (hiçbir `<script>` enjeksiyonu çalışmaz); `connect-src` üç API artı `localhost`/`127.0.0.1` (herhangi bir port) ile sınırlıdır; harici görsel, yazı tipi, iframe veya form yoktur. Satır içi stillere izin verilir (`style-src 'unsafe-inline'`), çünkü uygulama `style` öznitelikleri üretir.

### 1.2.1 — 2026-10-22
- Sayfa başlığı ve açıklama/Open Graph meta etiketleri artık arayüz dilini izliyor.

### Harici özel uç nokta (OpenRouter, DeepSeek, Mistral vb.)

Birlikte gelen CSP ile özel bir uç nokta yalnızca `localhost`/`127.0.0.1` üzerinde çalışır. Harici bir sunucu için CSP gevşetilmelidir — bu da anahtar korumasını zayıflatır (enjekte edilmiş bir betik, çalışabildiği sürece anahtarları o sunucuya gönderebilir; `script-src` içindeki özet bunu önler, ancak savunma tek katmanlıdır). Yine de isterseniz:

1. `index.html` dosyasını indirin ve bir düzenleyicide açın.
2. `<meta http-equiv="Content-Security-Policy" …>` etiketinde sunucunuzu `connect-src` içine ekleyin, örneğin `https://openrouter.ai`.
3. **`<script>` bloğunda hiçbir şeyi değiştirmeyin**: CSP'deki özet artık eşleşmez ve sayfa başlamaz. Betiği değiştirirseniz SHA-256 özetini yeniden hesaplayın ve `script-src` içinde değiştirin.
4. Dosyayı yerelde açın (veya kendi kopyanızı yayımlayın).

Ollama için: onu, sayfanın kaynağına (ör. `https://chiuta.github.io`) ayarlanmış `OLLAMA_ORIGINS` değişkeniyle başlatın, aksi hâlde tarayıcı yanıtı engeller (CORS). HTTPS üzerinden yayımlanan sayfadan `http://localhost` tarayıcılarca istisna olarak izin verilir; `http://192.168.x.x` gibi bir yerel ağ adresine izin verilmez.

## API anahtarları için parola şifrelemesi (2.1.0'dan beri, isteğe bağlı)

⚙ Ayarlar'da bir "Parola koruması" kartı vardır. **Varsayılan olarak kapalı**: anahtarlar yukarıda açıklandığı gibi `localStorage` içinde düz metin olarak kalır.

- Açtığınızda, o anda girilmiş anahtarlar **AES-256-GCM** ile şifrelenir; şifreleme anahtarı parolanızdan **PBKDF2-SHA256, 600.000 yineleme ve rastgele 16 baytlık tuz** ile türetilir ve `nexus:aik-vault` içinde tek bir zarf olarak saklanır. `nexus:settings` içinde tutulan ayarlar bundan sonra anahtar içermez. Düz metin kopyası ancak zarf geri okunup başarıyla çözüldükten sonra değiştirilir (kayıpsız geçiş). "Korumayı kapat", parolayı onayladıktan sonra anahtarları normal ayarlara geri yükler.
- Açılışta uygulama parolayı ister (iletişim kutusunu kapatabilirsiniz; anahtarlar kullanılamaz kalır ve Ayarlar'dan açılabilir). Kilidi açılmış anahtarlar yalnızca bellekte yaşar; "Şimdi kilitle" onları bırakır.
- **Dürüst sınırlar:** bileşen küçüktür ve **üçüncü bir taraf tarafından denetlenmemiştir**; parola geri kazanılamaz (unutursanız anahtarları yeniden girin); anahtarların kilidi açıkken sayfada çalışan kötü amaçlı bir betiğe veya eklentiye karşı koruma sağlamaz; kısa bir parola çevrimdışı tahmin edilebilir. Kartın metni Romence ve İngilizce olarak vardır (diğer diller İngilizceye döner).
- "Tüm yerel verileri sil" kasayı da kaldırır. Testler: `node tests/keyvault-core.test.mjs` ve `node tests/keyvault-ui.test.mjs`.
- Diller: kart ve iletişim kutuları 8 arayüz dilinin hepsinde mevcuttur (RO ve EN elle yazılmıştır; FR/IT/ES/PT/DE/HU **makine çevirisidir, anadili konuşanlarca doğrulanmamıştır**). Test: `node tests/keyvault-i18n.test.mjs`. Ayarlar'daki "düz metin olarak saklanır" uyarısı artık her dilde isteğe bağlı şifrelemeden de söz ediyor.

## Nexus fără frontiere ve AI Liber

İkisi de tek dosyalı sohbet ön yüzleridir ve "kendi API anahtarınızla sohbet" kısmında örtüşürler; bilerek ayrı tutulmuşlardır. **Nexus**, zaten anahtarı olan kişiler için çalışma aracıdır: ajanlar (kişilikler), ajan akışları, Anthropic / OpenAI / Google / "Özel". **AI Liber** açık kapıdır: hesapsız ücretsiz modeller (Pollinations, DuckDuckGo, AI Horde), ücretsiz yapay zekâlar rehberi, sınav, istem fikirleri, tarayıcıda WebLLM ve daha fazla sağlayıcı (Groq, Mistral, OpenRouter, Perplexity...), ancak ajan veya akış yoktur. Ayrıca bakın: https://chiuta.github.io/AI-Liber/

## Sınırlar ve uyarılar

- Model adları sık değişir. Uygulamadaki öneriler (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) 2026-10-08 tarihinde resmî belgelerde elle kontrol edilmiştir ve güncelliğini yitirmiş olabilir; hesabınız için kullanılabilirliklerini ve fiyatları garanti etmiyorum. Eski bir sürüm kullandıysanız, Ayarlar'da ve eski konuşmalarda kayıtlı modeller artık var olmayabilir: değiştirin.
- Gerçek API'lerle test etmedim (yalnızca sahte yanıtlar kullandım). Sağlayıcıların gerçek özellikleri (bazı uç noktalarda CORS, bazı modellerin reddettiği parametreler) ortaya çıkabilir.
- Anthropic için sabit 4096 çıktı belirteci sınırı. Araç çağrısı, ek/görsel, web araması yok.
- Uzun konuşmalar: yalnızca son mesajlar gönderilir (yukarıya bakın); `localStorage` genellikle ~5 MB'tır — aşıldığında uyarı alırsınız ve konuşmalar artık kaydedilmez: dışa aktarın.
- Bir modelin yanıtı yanlış, uydurma veya uygunsuz olabilir; güvenmeden önce kontrol edin. Görüntülenen bir bağlantının metni gerçek adresten farklı olabilir (adres, üzerine gelince `title` içinde görünür).
- Çağrıların maliyeti size aittir; uygulama harcamayı sınırlamaz.
- Kişisel proje, "olduğu gibi" sunulur, garanti yoktur.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. Sayfa internetsiz başlar, ancak sohbet için ağ (veya yerel bir model, ör. `localhost` üzerinde Ollama) gerekir.

## Geçmiş / Değişiklik günlüğü

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama hırsızlığına (clickjacking) karşı koruma.

- 1.2.3 — 2026-10-22: İki window.confirm istemi (konuşmayı sil, tüm verileri sil) sayfa içi iletişim kutularıyla değiştirildi; model yanıtlarındaki başlıklar artık sayfada fazladan h1/h2 oluşturmuyor; mobilde metin ≥ 12 px ve daha büyük alt bilgi bağlantıları.

- 1.2.2 — 2026-10-22: **düzeltme**: Base URL alanındaki örnek metin (“veya”) artık seçilen dili izliyor.
### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 1.0.0 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (mesaj alanının altında).

### 11.10.2026 (üçüncü güncelleme) — 11 Ekim 2026
- Düzeltildi: ilk mesajı API anahtarı olmadan (veya uç nokta/model olmadan) gönderirseniz yazılan metin kayboluyordu; şimdi giriş alanında kalıyor ve bildirim bunu söylüyor.
- Boş durum, kayıtlı anahtarı (veya uç noktası) olan bir sağlayıcı bulunmadığı sürece "Ayarlar'ı aç" düğmesiyle bir başlangıç adımı gösterir; biri eklenince kaybolur.

### 11.10.2026 (ikinci güncelleme) — 11 Ekim 2026
- Konuşmalarda arama (başlık ve metin), geçerli konuşmanın Markdown'a aktarılması ve konuşma için bir yazdırma stili.

### 11.10.2026 — 11 Ekim 2026
- Erişilebilirlik: ana alanda tek bir h1 başlığı (kenar çubuğundaki mobilde gizliydi); 1280 ve 360 px'te ihlalsiz axe denetimi.
- Model önerileri 2026-10-08 tarihinde doğrulananlar olarak kalır (tarih uygulamada görünür); 11.10.2026'da yeniden doğrulanmadılar — Ayarlar'daki listeyi veya "Model listesini güncelle" ile kontrol edin.

## Lisans

MIT — LICENSE dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Nexus fără frontiere, tek dosyalı, Romence arayüzlü, çok sağlayıcılı bir yapay zekâ sohbet istemcisidir: Anthropic, OpenAI, Google Gemini veya OpenAI uyumlu herhangi bir uç nokta, doğrudan tarayıcınızdan çağrılır (Anthropic ve OpenAI uyumlular için SSE akışı; Gemini akışsızdır). Sunucusu ve telemetrisi yoktur, ancak çevrimdışı değildir: mesajlar ve geçmiş doğrudan seçtiğiniz sağlayıcıya gider ve API anahtarları localStorage içinde şifrelenmeden saklanır. Sıkı bir CSP bağlantıları üç API artı localhost ile sınırlar; harici özel uç noktalar yerel bir kopyada CSP'nin düzenlenmesini gerektirir (belgelenmiştir). Markdown, kaçışlayan küçük bir oluşturucuyla işlenir (XSS yüklerine karşı test edildi); dışa aktarma anahtar içermez. "Kod" ve "Cowork" kişiliklerdir, entegrasyon değildir. Yalnızca sahte API yanıtlarıyla test edildi.
