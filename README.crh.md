# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Soñki yañartma:** 2026-11-22

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Vaziyet:** sabit (2.2.0). API açqıçlarını ihtiyariy parol ile şifrelev yañıdır ve **üçünci bir taraf tarafından teşkerilmegen**.

**Oflayn:** yoq. Interfeys ilk ziyaretten soñra oflayn yüklenir, amma er bir mesaj içün saylanğan temin eticiğe (yaki Ollama kibi yerli bir soñ noqtağa) ağ bağlantısı kerek.

Bir tek HTML dosyasında şahsiy yapay zekâ sohbet merkezi: brauzerden doğrudan Anthropic, OpenAI, Google yaki OpenAI ile uyumlı bir soñ noqta ile söyleşesiñiz. **Oflayn bir ilova degil** ve açqıçlarıñız brauzerde, ögceden berilgen alda şifrelenmegen halde tura (2.2.0'dan berli ihtiyariy parol şifreleví bar) — "Mahremlik ve ağ" bölümini oquñız.

**Canlı ilova:** https://chiuta.github.io/Nexus-fara-frontiere/

![Ekran körünişi (nümüne sözleşüv)](screenshot.en.png)

## Bu nedir

Öz serveri olmağan sohbet müşterisi: sahifede arqa uç yoq, esap talap etilmey ve telemetriya yibermey. Öz API açqıçlarıñıznı kirsetesiñiz, ve talaplar doğrudan brauzeriñizden saylanğan temin eticiğe bara. Ağsız ve açqıçsız, hiç bir model ile söyleşe bilmeysiñiz.

## İmkânlar

Kodda teşkerilgen ve "test" yazılğan yerlerde, **taqlit (mock)** cevaplar ile başsız brauzerde (Chromium/Playwright) teşkerilgen — temin eticilerniñ API'lerine qarşı kerçek çağırışlar yapmadım.

- **Agent aqımları (2.0):** ⛓ Aqımlar bölümünde adımlar zinciri (model talimatı, yerli aracı, qayta deneme/toqtatma/ihtar ile teşkerüv) qurasıñız, yerlide adım-adım çalıştırasıñız ve tam bir jurnal (.md olaraq ihraç etilebilir) alasıñız. Sınırlar: 12 adım, 20 model çağırışı, 3 qayta deneme. Paylaşıla bilgen JSON şablonları (açqıçsız). Talimat adımları metinni cari sözleşüvniñ temin eticiğine yiberir; aracılar ve teşkerüvler brauzerde qala.
- Dört temin etici: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) ve "Hususiy" (OpenAI ile uyumlı er hangi soñ noqta: Ollama, LM Studio, OpenRouter ve ilâh.).
- Anthropic ve OpenAI/uyumlılar içün SSE aqımı (test). **Google aqım yapmay**: cevap soñunda bütün olaraq körüne.
- "Toqtat" tuğmesi (talapnı ret eter; qısmiy metin qala, "toqtatıldı" dep işaretlene) ve 5 daqika devamında hiç cevap kelmese, ög'özünden ret etüv.
- Agentler (şahsiyetler): Umumiy, Kod, Cowork, Araştırma + öz agentleriñiz (ad, sistema talabı, temin etici, model). **"Kod" ve "Cowork" yalıñız şahsiyetlerdir**: API'dagi açıq modellerniñ üstüne qurulğan sistema talaplarıdır, Codex yaki Claude Cowork mahsulatlarına entegratsiya degil.
- Öz asğariy Markdown'ı: başlıqlar, tizimler, qalın/italik, satır ichi kod ve kod blokları ("Kopiyala" ile), `http(s)` bağlantıları. Cedvel yoq, resim yoq. Cevaplardaki er bir HTML metin olaraq köstereyle; `![](…)` resimleri yüklenmey, anıñ içün cevap üçünci taraflarğa talap tetikley almay (şu yüklerle sınalğan: `<img onerror>`, `javascript:`, hâm HTML, `<script>`, `<svg onload>`, `<iframe>`).
- `localStorage` içinde bir qaç sözleşüv, tüzetile bilgen serlevha, silüv; serlevha ve metin boyunca yan panel qıdırması (aksent ve büyük/kiçik arif ayırmay).
- "⇩ MD" cari sözleşüvni Markdown dosyası olaraq saqlay (açqıçsız; metinde çıqqan açqıç maskelene); basma (Ctrl+P) yalıñız cari sözleşüvni, aq arqa zeminde çıqara.
- JSON ihraç/idhal (sözleşüvler ve agentler, **açqıçsız**), idhal etilgen dosyanıñ arıtılması ile.
- Model tizimi tüzetile bile ve açqıçıñız ile temin eticiniñ API'sinden qaytadan yüklene bile.
- Er temin etici içün "Açqıçnı sil" ve "Bütün yerli malümatnı sil".
- İlk qullanuv yönelişi: boş alet eksik API açqıçını kösterip, tuğmeden Ayarlar'nı açadır; açqıç eksik olsa, yazılğan metin yoq olmay.
- 401, 403, 404, 429 (temin etici berse `Retry-After` ile), 5xx, aqım ortasındaki hatalar ve ağ/CORS/CSP içün açıq hata haberleri (test).

## Qullanuv qılavuzı

1. Sahifeni (yaki yerlide `index.html` dosyasını) açıñız ve **⚙ Ayarlar**'ğa basıñız.
2. Eñ üstteki ihtarnı oquñız, soñra istegen temin eticiñizniñ API açqıçını yapıştırıñız ("kösterüv" tuğmesi açqıçnı kösterir). Hacet sarfı sınırı olğan hususiy bir açqıç qullanıñız.
3. **Bağlantını sına**'ğa basıñız (asğariy bir talap yapa ve ilk metin parçasında ret eter).
4. Teklif etilgen model ismi artıq yoq olsa, **Model tizimini yañart**'qa basıñız yaki ismni doğrudan "Model" sahasına yazıñız.
5. Ayarlar'nı qapatıñız, **+ Yañı sözleşüv**'ge basıñız, yuqarı panelden agentni, temin eticiğni ve modelni saylañız ve mesajnı yazıñız (Enter yibere, Shift+Enter yañı satır).
6. **Toqtat** devam etken cevapnı kese.
7. **İhraç et** sözleşüvlerni ve agentlerni bir JSON dosyasına saqlay; **İdhal et** dosyadan olarnı qoşa (almaştırmay). Yalıñız ışanğan dosyalarıñıznı idhal etiñiz: idhal etilgen agentniñ talabı modelniñ cevaplarına tesir eter.

## Mahremlik ve ağ

**Brauzerde qalğanlar**
- `localStorage`: sözleşüvler, agentler, ayarlar ve **API açqıçları, açıq metin olaraq (şifrelenmegen)**. `localStorage` bloklanğan yaki tolu olsa (meselâ, hususiy rejim), ilova hotırada çalışa ve er şeyniñ saqlanmağanı aqqında sizni ihtar eter.
- Açqıçlarnı brauzer profiline kirüvi olğan er kes, zararlı eklentiler yaki mümkün bir XSS oqup ola. Alınğan tedbirler: CSP (aşağıda), cevaplardaki bütün münderice qaçışlana, idhal arıtıla. Olar tehlikeni ketermeyler: ilovanı açıq/ortaq kompyuterlerde qullanmañız, hususiy açqıçlar qullanıñız ve şübe olsa ret etiñiz.
- İhraçta açqıç yoq (teşkerilgen; saqlanğan bir açqıç yine de sözleşüv metninde çıqsa, ihraç vaqtında maskelene). İhraç etilgen sözleşüvler yazğanıñız er şeyni ihtiva etebilir.

**Brauzerden ne ve qayda çıqa** (yalıñız mesaj yibergende, bağlantını sınağanda yaki model tizimini yañartqanda)
- Anthropic: `https://api.anthropic.com/v1/messages` ve `/v1/models`. Açqıç `x-api-key` başlığında bara.
- OpenAI: `https://api.openai.com/v1/chat/completions` ve `/v1/models`. `Authorization: Bearer …` başlığı.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` ve `/v1beta/models`. Açqıç `x-goog-api-key` başlığında bara (URL'de degil).
- Hususiy: URL'ñiz + `/v1/chat/completions` ve `/v1/models`; açqıç belgilegen olsañız, o URL'ge Bearer olaraq bara. `http://` yalıñız `localhost`/`127.0.0.1` içün qabul etile.
- Er mesaj ile temin eticiğe bular yiberile: açqıç, agentniñ sistema talabı ve sözleşüv tarihı (soñki 100 mesaj, eñ çoq ~300 000 işaret; qısqartılsa, ilova size haber bere). Saylanğan temin eticiniñ malümat siyasetleri qullanıla.
- Başqa server yoq: telemetriya, CDN, haricî yazı tipi yaki skript yoq. Cevaplardaki bağlantılar yalıñız çertüv ile açıla (`noopener noreferrer`) ve sahife `referrer: no-referrer` talap eter.

**`anthropic-dangerous-direct-browser-access` başlığı**: Anthropic API'si, web sahifesindeki açqıç tehlikeli olğanı içün, brauzerden kelgen CORS çağırışlarını ög'ceden berilgen alda ret eter. Başlıq bu tehlikeni qabul etkeniñizniñ açıq tasdıqıdır. İlova onı yibere, çünki aksi halde bir tek HTML dosyasından Anthropic ile söyleşe almay.

**Content-Security-Policy** (`<meta>` içinde): skriptlerge yalıñız sahife skriptiniñ hash'ına köre izin berile (er hangi `<script>` enjeksiyası çalışmay); `connect-src` üç API ve `localhost`/`127.0.0.1` (er hangi port) ile sınırlı; haricî resim, yazı tipi, iframe yaki forma yoq. Satır ichi stillerge izin berile (`style-src 'unsafe-inline'`), çünki ilova `style` ögeleri yarata.

### 1.2.1 — 2026-10-22
- Sahife serlevhası ve tasvir/Open Graph meta etiketleri endi interfeys tilini ekile.

### Haricî hususiy soñ noqta (OpenRouter, DeepSeek, Mistral ve ilâh.)

Berilgen CSP ile hususiy soñ noqta yalıñız `localhost`/`127.0.0.1` üzerinde çalışa. Haricî bir server içün CSP yumuşatılmalı — bu da açqıç qorçalavını zayıflata (enjekte etilgen skript, çalışa bilgen müddetçe, açqıçlarnı o serverge yibere bile; `script-src` içindeki hash bunı men eter, amma savunma bir qatlıdır). Yine de istesiñiz:

1. `index.html` dosyasını indiriñiz ve bir redaktörde açıñız.
2. `<meta http-equiv="Content-Security-Policy" …>` etiketinde serveriñizni `connect-src` içine qoşuñız, meselâ `https://openrouter.ai`.
3. **`<script>` blokunda hiç bir şeyni deñiştirmeñiz**: CSP'deki hash artıq uyğun kelmey ve sahife başlamaz. Skriptni deñiştirseñiz, SHA-256 hash'ını qaytadan esaplañız ve `script-src` içinde almaştırıñız.
4. Dosyanı yerlide açıñız (yaki öz nusqañıznı neşir etiñiz).

Ollama içün: onı sahifeniñ menşesine (meselâ `https://chiuta.github.io`) qurulğan `OLLAMA_ORIGINS` deñişkeni ile başlatıñız, aksi halde brauzer cevapnı bloklay (CORS). HTTPS üzerinden neşir etilgen sahifeden `http://localhost` brauzerler tarafından istisna olaraq ruhsat etile; `http://192.168.x.x` kibi yerli ağ adresine ruhsat yoq.

## API açqıçları içün parol şifreleví (2.1.0'dan berli, ihtiyariy)

⚙ Ayarlar'da "Parol qorçalavı" kartı bar. **Ög'ceden berilgen alda sönük**: açqıçlar yuqarıda tasvir etilgeni kibi `localStorage` içinde açıq metin olaraq qala.

- Açqanıñızda, şu anda kirsetilgen açqıçlar **AES-256-GCM** ile şifrelene; şifreleme açqıçı parolıñızdan **PBKDF2-SHA256, 600 000 tekrarlav ve tesadüfiy 16 baytlıq tuz** ile çıqarıla ve `nexus:aik-vault` içinde bir tek zarf olaraq saqlana. `nexus:settings` içinde tutulğan ayarlar bundan soñra açqıç ihtiva etmey. Açıq metin nusqası zarf qaytadan oqulıp muvafaqiyetli çözülgenden soñra almaştırıla (ziyansız keçiş). "Qorçalavnı söndür", parolnı tasdıqlağanıñızdan soñra açqıçlarnı adiy ayarlarğa qaytara.
- Açılışta ilova parolnı soray (dialog penceresini qapata bilesiñiz; açqıçlar elde olmayıp qala ve Ayarlar'dan açıla bile). Qulfı açılğan açqıçlar yalıñız hotırada yaşay; "Şimdi qulfla" olarnı bıraqa.
- **Dürüst sınırlar:** teşkil etken parça kiçiktir ve **üçünci bir taraf tarafından teşkerilmegen**; parol qaytarıla almay (unutsañız, açqıçlarnı yañıdan kirsetiñiz); açqıçlarnıñ qulfı açıq ekende sahifede çalışqan zararlı skriptten yaki eklentiden qorçalamay; qısqa parol oflayn tahmin etile bile. Kartnıñ metni rumın ve ingliz tillerinde bar (başqa tiller ingliz tiline qayta).
- "Bütün yerli malümatnı sil" kasanı da ketere. Testler: `node tests/keyvault-core.test.mjs` ve `node tests/keyvault-ui.test.mjs`.
- Tiller: kart ve dialoglar 8 interfeys tilinde de bar (RO ve EN qol ile yazılğan; FR/IT/ES/PT/DE/HU **maşina tercimesidir, ana tilini bilgenler tarafından teşkerilmegen**). Test: `node tests/keyvault-i18n.test.mjs`. Ayarlar'daki "açıq metin olaraq saqlana" ihtarı endi er tilde ihtiyariy şifrelevni de añdıra.

## Nexus fără frontiere ve AI Liber

İkisi de bir dosyalı sohbet ögyüzleridir ve "öz API açqıçıñız ile sohbet" qısmında kesişeler; maqsatlı olaraq ayrı tutulğan. **Nexus**, açqıçı olğanlar içün çalışma aracıdır: agentler (şahsiyetler), agent aqımları, Anthropic / OpenAI / Google / "Hususiy". **AI Liber** açıq qapıdır: esapsız parasız modeller (Pollinations, DuckDuckGo, AI Horde), parasız yapay zekâlar qılavuzı, viktorina, talap fikirleri, brauzerde WebLLM ve deha çoq temin etici (Groq, Mistral, OpenRouter, Perplexity...), amma agent yaki aqım yoq. Bunı da qarañız: https://chiuta.github.io/AI-Liber/

## Sınırlar ve ihtarlar

- Model isimleri sıq deñişe. İlovadaki teklifler (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) 2026-10-08 tarihinde resmiy vesiqalarda qol ile teşkerilgen ve eskirgen ola bile; esabıñız içün mevcutlığını ve fiyatlarnı kafillemeyim. Eski bir sürümni qullanğan olsañız, Ayarlar'da ve eski sözleşüvlerde saqlanğan modeller artıq bulunmay bile: deñiştiriñiz.
- Kerçek API'ler ile sınamadım (yalıñız taqlit cevaplar qullandım). Temin eticilerniñ kerçek hususiyetleri (bazı soñ noqtalarda CORS, bazı modeller ret etken parametrler) çıqa bile.
- Anthropic içün sabit 4096 çıqış tokeni sınırı. Aracı çağırışı yoq, ek/resim yoq, web qıdırması yoq.
- Uzun sözleşüvler: yalıñız soñki mesajlar yiberile (yuqarıya baqıñız); `localStorage` adetince ~5 MB'tır — aşılğanda ihtar alasıñız ve sözleşüvler artıq saqlanmay: ihraç etiñiz.
- Modelniñ cevabı yañlış, uydurılğan yaki yarasız ola bile; ışanmazdan evel teşkeriñiz. Köstergilgen bağlantınıñ metni kerçek adresten farqlı ola bile (adres, üzerine kelgende, `title` içinde körüne).
- Çağırışlarnıñ qıymeti sizge aittir; ilova sarfnı sınırlamay.
- Şahsiy proyekt, "olğanı kibi" teklif etile, kafillik yoq.

## Yerlide / oflayn çalıştırma

`index.html` dosyasını indiriñiz ve brauzerde açıñız. Sahife internetsiz başlay, amma sohbet içün ağ (yaki yerli model, meselâ `localhost` üzerinde Ollama) kerek.

## Tarih / Deñişiklikler jurnalı

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuqunuv maqsatları ve asğariy metin ölçüsi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600 000 tekrarlavlı PBKDF2, clickjacking'ge qarşı qorçalav.

- 1.2.3 — 2026-10-22: İki window.confirm talabı (sözleşüvni sil, bütün malümatnı sil) sahife ichi dialoglar ile almaştırıldı; model cevaplarındaki serlevhalar endi sahifede artıq h1/h2 yaratmay; mobilde metin ≥ 12 px ve deha büyük alt malümat bağlantıları.

- 1.2.2 — 2026-10-22: **tüzetme**: Base URL sahasındaki nümüne metin (“yaki”) endi saylanğan tilni ekile.
### 1.1.0 — 2026-10-14
- Yedek ve malümat etiketlev (fff-kit).

### 1.0.0 — 12 Oktyabr 2026
- Sürüm ve soñki yañartma tarihı ilovada köstergile (mesaj sahasınıñ altında).

### 11.10.2026 (üçünci yañartma) — 11 Oktyabr 2026
- Tüzetildi: birinci mesajnı API açqıçsız (yaki soñ noqtasız/modelsiz) yibersañiz, yazılğan metin yoq ola edi; endi kirüv sahasında qala ve haber bunı ayta.
- Boş alet, saqlanğan açqıçı (yaki soñ noqtası) olğan temin etici bulunmağan müddetçe "Ayarlar'nı aç" tuğmesi ile bir başlanğıç adımını köstere; biri qoşulğanda yoq ola.

### 11.10.2026 (ekinci yañartma) — 11 Oktyabr 2026
- Sözleşüvlerde qıdırma (serlevha ve metin), cari sözleşüvniñ Markdown'ğa ihraçı ve sözleşüv içün basma stili.

### 11.10.2026 — 11 Oktyabr 2026
- Erişilebilirlik: esas sahada bir tek h1 serlevhası (yan paneldeki mobilde gizli ede); 1280 ve 360 px'te ihlalsiz axe teşkerüvi.
- Model teklifleri 2026-10-08 tarihinde teşkerilgenler olaraq qala (tarih ilovada körüne); 11.10.2026'da qaytadan teşkerilmedi — Ayarlar'daki tizimni yaki "Model tizimini yañart" ile teşkeriñiz.

## Lisenziya

MIT — LICENSE dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

Nexus fără frontiere — bir dosyalı, rumın tilli, çoq temin etici yapay zekâ sohbet müşterisidir: Anthropic, OpenAI, Google Gemini yaki OpenAI ile uyumlı er hangi soñ noqta, doğrudan brauzeriñizden çağırıla (Anthropic ve OpenAI-uyumlılar içün SSE aqımı; Gemini aqımsızdır). Serveri ve telemetriyası yoq, amma oflayn degil: mesajlar ve tarih doğrudan saylağan temin eticiñizge bara ve API açqıçları localStorage'da şifrelenmegen halde saqlana. Qatı CSP bağlantılarnı üç API ve localhost ile sınırlay; haricî hususiy soñ noqtalar yerli nusqada CSP'ni tüzetüvni talap eter (vesiqalanğan). Markdown qaçışlağan kiçik bir tasvirlev ile işlene (XSS yüklerine qarşı sınalğan); ihraçta açqıç yoq. "Kod" ve "Cowork" şahsiyetlerdir, entegratsiya degil. Yalıñız taqlit API cevapları ile sınalğan.
