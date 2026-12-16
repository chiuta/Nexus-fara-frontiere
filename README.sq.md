# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22 nëntor 2026

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Statusi:** i qëndrueshëm (2.2.0). Enkriptimi opsional i çelësave API me fjalëkalim është i ri dhe **nuk është audituar nga një palë e tretë**.

**Offline:** jo. Ndërfaqja ngarkohet offline pas vizitës së parë, por çdo mesazh kërkon lidhje rrjeti me ofruesin e zgjedhur (ose me një pikë fundore lokale si Ollama).

Një qendër personale bisedash me AI në një skedar të vetëm HTML: bisedoni drejtpërdrejt nga shfletuesi me Anthropic, OpenAI, Google ose një pikë fundore të përputhshme me OpenAI. **Nuk është aplikacion offline** dhe çelësat tuaj qëndrojnë në shfletues, të paenkriptuar si parazgjedhje (enkriptim opsional me fjalëkalim që nga 2.2.0) — lexoni seksionin “Privatësia dhe rrjeti”.

**Aplikacioni live:** https://chiuta.github.io/Nexus-fara-frontiere/

![Pamje ekrani (bisedë demonstruese)](screenshot.en.png)

## Çfarë është

Një klient bisede pa server të vetin: faqja nuk ka backend, nuk ka llogari dhe nuk dërgon telemetri. Ju shkruani çelësat tuaj API dhe kërkesat shkojnë drejtpërdrejt nga shfletuesi juaj te ofruesi i zgjedhur. Pa rrjet dhe pa çelës nuk mund të bisedoni me asnjë model.

## Veçoritë

Verifikuar në kod dhe, ku shkruan “test”, në një shfletues pa ndërfaqe (Chromium/Playwright) me përgjigje **të simuluara** — nuk kam bërë thirrje reale ndaj API-ve të ofruesve.

- **Rrjedha agjentësh (2.0):** te ⛓ Flows ndërtoni një zinxhir hapash (udhëzim për modelin, mjet lokal, kontroll me riprovim/ndalim/paralajmërim), e ekzekutoni lokalisht hap pas hapi dhe merrni një regjistër të plotë (i eksportueshëm në .md). Kufijtë: 12 hapa, 20 thirrje modeli, 3 riprovime. Shabllone JSON të ndashme (pa çelësa). Hapat e udhëzimit dërgojnë tekst te ofruesi i bisedës aktuale; mjetet dhe kontrollet mbeten në shfletues.
- Katër ofrues: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) dhe “Custom” (çdo pikë fundore e përputhshme me OpenAI: Ollama, LM Studio, OpenRouter etj.).
- Transmetim SSE për Anthropic dhe për OpenAI/të përputhshmet (test). **Google nuk transmeton**: përgjigjja shfaqet e plotë, në fund.
- Butoni “Stop” (anulon kërkesën; teksti i pjesshëm mbetet, i shënuar “ndalur”) dhe ndërprerje automatike pas 5 minutash pa asnjë përgjigje.
- Agjentët (persona): General, Code, Cowork, Research + agjentët tuaj (emër, system prompt, ofrues, model). **“Code” dhe “Cowork” janë vetëm persona**: system prompts mbi modelet publike në API, jo integrime me produktet Codex ose Claude Cowork.
- Markdown minimal i vetin: tituj, lista, e trashë/e pjerrët, kod brenda rreshtit dhe blloqe kodi (me “Copy”), lidhje `http(s)`. Pa tabela, pa imazhe. Çdo HTML në përgjigje shfaqet si tekst; imazhet `![](…)` nuk ngarkohen, ndaj një përgjigje nuk mund të shkaktojë kërkesa te palë të treta (testuar me ngarkesa: `<img onerror>`, `javascript:`, HTML i papërpunuar, `<script>`, `<svg onload>`, `<iframe>`).
- Shumë biseda në `localStorage`, titull i redaktueshëm, fshirje; kërkim në shiritin anësor sipas titullit dhe tekstit (pa dallim diakritikësh dhe shkronjash të mëdha/të vogla).
- “⇩ MD” e ruan bisedën aktuale si skedar Markdown (pa çelësa; një çelës që shfaqet në tekst maskohet); shtypja (Ctrl+P) jep vetëm bisedën aktuale, në sfond të bardhë.
- Eksport/import JSON (biseda dhe agjentë, **pa çelësa**), me sanitizim të skedarit të importuar.
- Lista e modeleve është e redaktueshme dhe mund të ringarkohet nga API i ofruesit, me çelësin tuaj.
- “Fshi çelësin” për çdo ofrues dhe “Fshi të gjitha të dhënat lokale”.
- Udhëzim për përdorimin e parë: gjendja e zbrazët tregon çelësin API që mungon dhe hap Cilësimet nga një buton; teksti i shkruar nuk humbet nëse çelësi mungon.
- Mesazhe të qarta gabimi për 401, 403, 404, 429 (me `Retry-After` nëse ofruesi e jep), 5xx, gabime në mes të transmetimit dhe rrjet/CORS/CSP (test).

## Udhëzues për përdoruesin

1. Hapni faqen (ose `index.html` lokalisht) dhe shtypni **⚙ Cilësimet**.
2. Lexoni paralajmërimin në krye, pastaj ngjitni çelësin API për ofruesin që dëshironi (butoni “shfaq” e zbulon). Përdorni një çelës të dedikuar me kufi shpenzimi.
3. Shtypni **Testo lidhjen** (bën një kërkesë minimale dhe e ndërpret në fragmentin e parë të tekstit).
4. Nëse emri i modelit të sugjeruar nuk ekziston më, shtypni **Përditëso listën e modeleve** ose shkruani emrin drejtpërdrejt në fushën “Model”.
5. Mbyllni Cilësimet, shtypni **+ Bisedë e re**, zgjidhni agjentin, ofruesin dhe modelin nga shiriti lart dhe shkruani mesazhin (Enter dërgon, Shift+Enter rresht i ri).
6. **Stop** ndërpret një përgjigje në vazhdim.
7. **Eksporto** i ruan bisedat dhe agjentët në një skedar JSON; **Importo** i shton (nuk i zëvendëson) nga një skedar. Importoni vetëm skedarë që i besoni: prompt-i i një agjenti të importuar ndikon në përgjigjet e modelit.

## Privatësia dhe rrjeti

**Çfarë mbetet në shfletues**
- `localStorage`: biseda, agjentë, cilësime dhe **çelësat API, në tekst të qartë (të paenkriptuar)**. Nëse `localStorage` është i bllokuar ose plot (p.sh. në modalitet privat), aplikacioni punon në memorie dhe ju paralajmëron se asgjë nuk ruhet.
- Çelësat mund të lexohen nga kushdo që ka qasje në profilin e shfletuesit, nga zgjerime dashakeqe ose nga një XSS i mundshëm. Masat e marra: CSP (më poshtë), e gjithë përmbajtja në përgjigje escape-ohet, importi sanitizohet. Ato nuk e eliminojnë rrezikun: mos e përdorni aplikacionin në kompjuterë publikë/të përbashkët, përdorni çelësa të dedikuar dhe revokojini nëse keni dyshime.
- Eksporti nuk përmban çelësa (verifikuar; nëse një çelës i ruajtur shfaqet megjithatë në tekstin e një bisede, maskohet gjatë eksportit). Bisedat e eksportuara mund të përmbajnë çdo gjë që keni shkruar.

**Çfarë del nga shfletuesi dhe ku shkon** (vetëm kur dërgoni një mesazh, testoni lidhjen ose përditësoni listën e modeleve)
- Anthropic: `https://api.anthropic.com/v1/messages` dhe `/v1/models`. Çelësi shkon në header-in `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` dhe `/v1/models`. Header-i `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` dhe `/v1beta/models`. Çelësi shkon në header-in `x-goog-api-key` (jo në URL).
- Custom: URL-ja juaj + `/v1/chat/completions` dhe `/v1/models`; çelësi, nëse e vendosni, shkon si Bearer te ajo URL. `http://` pranohet vetëm për `localhost`/`127.0.0.1`.
- Me çdo mesazh te ofruesi dërgohen: çelësi, system prompt-i i agjentit dhe historiku i bisedës (100 mesazhet e fundit, më së shumti ~300 000 karaktere; nëse shkurtohet, aplikacioni ju njofton). Zbatohen politikat e të dhënave të ofruesit të zgjedhur.
- Nuk ka host të tjerë: pa telemetri, pa CDN, pa shkronja ose skripte të jashtme. Lidhjet në përgjigje hapen vetëm me klik (`noopener noreferrer`), dhe faqja kërkon `referrer: no-referrer`.

**Header-i `anthropic-dangerous-direct-browser-access`**: API i Anthropic refuzon si parazgjedhje thirrjet CORS nga shfletuesi, pikërisht sepse një çelës në një faqe web është i rrezikshëm. Header-i është konfirmimi juaj i qartë se e pranoni këtë rrezik. Aplikacioni e dërgon sepse përndryshe nuk mund të komunikojë me Anthropic nga një skedar i vetëm HTML.

**Content-Security-Policy** (në `<meta>`): skriptet lejohen vetëm mbi bazën e hash-it të skriptit të faqes (asnjë `<script>` i injektuar nuk ekzekutohet); `connect-src` kufizohet te tre API-t plus `localhost`/`127.0.0.1` (çdo port); pa imazhe, shkronja, iframe ose formularë të jashtëm. Stilet brenda rreshtit lejohen (`style-src 'unsafe-inline'`), sepse aplikacioni gjeneron atribute `style`.

### 1.2.1 — 2026-10-22
- Titulli i faqes dhe meta etiketat e përshkrimit/Open Graph tani ndjekin gjuhën e ndërfaqes.

### Pikë fundore e jashtme custom (OpenRouter, DeepSeek, Mistral etj.)

Me CSP-në e ofruar, një pikë fundore custom punon vetëm në `localhost`/`127.0.0.1`. Për një host të jashtëm, CSP duhet lehtësuar — dhe kjo dobëson mbrojtjen e çelësave (një skript i injektuar mund t'i dërgonte çelësat te ai host, për sa kohë që skripti mund të ekzekutohet; hash-i në `script-src` e parandalon, por mbrojtja është njështresore). Nëse prapë e doni:

1. Shkarkoni `index.html` dhe hapeni në një redaktues.
2. Në etiketën `<meta http-equiv="Content-Security-Policy" …>` shtoni host-in tuaj te `connect-src`, për shembull `https://openrouter.ai`.
3. **Mos ndryshoni asgjë në bllokun `<script>`**: hash-i në CSP nuk do të përputhej më dhe faqja nuk do të niset. Nëse ndryshoni skriptin, rillogaritni hash-in SHA-256 dhe zëvendësojeni në `script-src`.
4. Hapeni skedarin lokalisht (ose publikoni kopjen tuaj).

Për Ollama: nisni me ndryshoren `OLLAMA_ORIGINS` të vendosur te origjina e faqes (p.sh. `https://chiuta.github.io`), përndryshe shfletuesi e bllokon përgjigjen (CORS). Nga faqja e publikuar me HTTPS, `http://localhost` lejohet nga shfletuesit si përjashtim; një adresë e rrjetit lokal `http://192.168.x.x` jo.

## Enkriptimi i çelësave API me fjalëkalim (që nga 2.1.0, opsional)

Te ⚙ Cilësimet ka një kartë “Mbrojtje me fjalëkalim”. **E çaktivizuar si parazgjedhje**: çelësat mbeten në `localStorage` në tekst të qartë, siç përshkruhet më sipër.

- Kur e aktivizoni, çelësat e futur aktualisht enkriptohen me **AES-256-GCM**, me një çelës të nxjerrë nga fjalëkalimi juaj përmes **PBKDF2-SHA256, 600 000 iteracione dhe një kripë të rastësishme 16-bajtëshe**, dhe ruhen si një zarf i vetëm te `nexus:aik-vault`. Cilësimet e ruajtura te `nexus:settings` atëherë nuk përmbajnë çelësa. Kopja në tekst të qartë zëvendësohet vetëm pasi zarfi është rilexuar dhe dekriptuar me sukses (migrim pa humbje). “Çaktivizo mbrojtjen” i kthen çelësat te cilësimet normale pasi të konfirmoni fjalëkalimin.
- Gjatë hapjes, aplikacioni kërkon fjalëkalimin (mund ta mbyllni dritaren; çelësat mbeten të padisponueshëm dhe mund të shkyçen nga Cilësimet). Çelësat e shkyçur jetojnë vetëm në memorie; “Kyç tani” i heq.
- **Kufizime të sinqerta:** komponenti është i vogël dhe **nuk është audituar nga një palë e tretë**; fjalëkalimi nuk mund të rikuperohet (nëse e harroni, futni çelësat sërish); nuk mbron nga një skript ose zgjerim dashakeq që ekzekutohet në faqe ndërsa çelësat janë të shkyçur; një fjalëkalim i shkurtër mund të gjendet offline. Teksti i kartës ekziston në rumanisht dhe anglisht (gjuhët e tjera kalojnë në anglisht).
- “Fshi të gjitha të dhënat lokale” heq edhe kasafortën. Teste: `node tests/keyvault-core.test.mjs` dhe `node tests/keyvault-ui.test.mjs`.
- Gjuhët: karta dhe dialogët janë të disponueshme në të 8 gjuhët e ndërfaqes (RO dhe EN të shkruara me dorë; FR/IT/ES/PT/DE/HU janë **përkthime automatike, të paverifikuara nga folës amtarë**). Test: `node tests/keyvault-i18n.test.mjs`. Paralajmërimi “ruhet në tekst të qartë” në Cilësime tani përmend edhe enkriptimin opsional në çdo gjuhë.

## Nexus fără frontiere kundrejt AI Liber

Të dy janë frontend-e bisede me një skedar të vetëm dhe puqen në pjesën “bisedë me çelësin tuaj API”; mbahen të ndarë qëllimisht. **Nexus** është mjeti i punës për njerëz që kanë tashmë çelësa: agjentë (persona), rrjedha agjentësh, Anthropic / OpenAI / Google / “Custom”. **AI Liber** është dera e hapur: modele falas pa llogari (Pollinations, DuckDuckGo, AI Horde), një udhëzues për AI falas, kuiz, ide për prompt-e, WebLLM në shfletues dhe më shumë ofrues (Groq, Mistral, OpenRouter, Perplexity...), por pa agjentë dhe rrjedha. Shihni edhe: https://chiuta.github.io/AI-Liber/

## Kufizime dhe paralajmërime

- Emrat e modeleve ndryshojnë shpesh. Sugjerimet në aplikacion (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) u kontrolluan manualisht në dokumentacionin zyrtar më 2026-10-08 dhe mund të jenë të vjetruara; nuk garantoj disponueshmërinë e tyre për llogarinë tuaj, as çmimet. Nëse keni përdorur një version më të vjetër, modelet e ruajtura në Cilësime dhe në bisedat e vjetra mund të mos ekzistojnë më: ndryshojini.
- Nuk kam testuar me API-t reale (kam përdorur vetëm përgjigje të simuluara). Mund të shfaqen veçori reale të ofruesve (CORS në disa pika fundore, parametra të refuzuar nga disa modele).
- Kufi fiks prej 4096 tokenësh dalës për Anthropic. Pa thirrje mjetesh, pa bashkëngjitje/imazhe, pa kërkim në web.
- Biseda të gjata: dërgohen vetëm mesazhet e fundit (shih më sipër); `localStorage` zakonisht është ~5 MB — kur tejkalohet merrni një paralajmërim dhe bisedat nuk ruhen më: eksportojini.
- Përgjigjja e një modeli mund të jetë e gabuar, e shpikur ose e papërshtatshme; kontrolloni para se të mbështeteni. Teksti i një lidhjeje të shfaqur mund të ndryshojë nga adresa e vërtetë (adresa shfaqet kur kaloni treguesin sipër, te `title`).
- Kostot e thirrjeve janë tuajat; aplikacioni nuk e kufizon shpenzimin.
- Projekt personal, i ofruar “siç është”, pa garanci.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues. Faqja niset pa internet, por biseda kërkon rrjet (ose një model lokal, p.sh. Ollama në `localhost`).

## Historiku / Ditari i ndryshimeve

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: zona prekjeje dhe madhësi minimale e tekstit.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking.

- 1.2.3 — 2026-10-22: Dy dritaret window.confirm (fshirja e bisedës, pastrimi i të gjitha të dhënave) u zëvendësuan me dialogë brenda faqes; titujt në përgjigjet e modelit nuk krijojnë më h1/h2 shtesë në faqe; tekst ≥ 12 px dhe lidhje më të mëdha në fund të faqes në celular.

- 1.2.2 — 2026-10-22: **korrigjim**: teksti shembull në fushën Base URL (“or”) tani ndjek gjuhën e zgjedhur.
### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (nën fushën e mesazhit).

### 11.10.2026 (përditësimi i tretë) — 11 tetor 2026
- Korrigjuar: nëse e dërgonit mesazhin e parë pa çelës API (ose pa pikë fundore/model), teksti i shkruar humbte; tani mbetet në fushën e hyrjes dhe njoftimi e thotë këtë.
- Gjendja e zbrazët shfaq një hap nisjeje me butonin “Hap Cilësimet” për sa kohë që asnjë ofrues nuk ka çelës të ruajtur (ose pikë fundore); zhduket sapo të shtoni një.

### 11.10.2026 (përditësimi i dytë) — 11 tetor 2026
- Kërkim në biseda (titull dhe tekst), eksport i bisedës aktuale në Markdown dhe stil shtypjeje për bisedën.

### 11.10.2026 — 11 tetor 2026
- Qasshmëria: një titull i vetëm h1 në zonën kryesore (ai i shiritit anësor ishte fshehur në celular); kontroll axe pa shkelje në 1280 dhe 360 px.
- Sugjerimet e modeleve mbeten ato të verifikuara më 2026-10-08 (data shfaqet në aplikacion); nuk u riverifikuan më 11.10.2026 — kontrolloni listën në Cilësime ose me “Përditëso listën e modeleve”.

## Licenca

MIT — shihni skedarin LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Nexus fără frontiere është një klient bisede AI me shumë ofrues, me një skedar të vetëm dhe në gjuhën rumune: Anthropic, OpenAI, Google Gemini ose çdo pikë fundore e përputhshme me OpenAI, e thirrur drejtpërdrejt nga shfletuesi juaj (transmetim SSE për Anthropic dhe të përputhshmet me OpenAI; Gemini nuk transmeton). Nuk ka server dhe telemetri, por nuk është offline: mesazhet dhe historiku shkojnë drejtpërdrejt te ofruesi që zgjidhni, dhe çelësat API ruhen të paenkriptuar në localStorage. Një CSP e rreptë kufizon lidhjet te tre API-t plus localhost; pikat fundore të jashtme custom kërkojnë redaktimin e CSP në një kopje lokale (e dokumentuar). Markdown renderohet nga një renderues i vogël me escape (testuar kundër ngarkesave XSS); eksporti nuk përmban çelësa. “Code” dhe “Cowork” janë persona, jo integrime. Testuar vetëm me përgjigje të simuluara API.
