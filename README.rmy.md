# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni aktualizarea:** 2026-11-22

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Statusi:** stabilo (2.2.0). E opcionali šifrarea e API-kheiengiri e parolasa si nevi thaj **ni sas auditime katar o trito**.

**Offline:** na. E interface loadinel pes offline palo anglutno dikhipe, ama sakho mesaji kamel rețea ko provider so ligaljilo (vaj ko lokalo endpoint sar Ollama).

Jekh personalo AI chat hub ando jekh HTML file: vorbis direkt andar o browser le Anthropic, OpenAI, Google vaj jekhe OpenAI-compatible endpoint-ioske. **Na si offline aplikacia** thaj ti keiya terdjon ando browser, bi šifrimen sar sistem (opcionali šifrarea e parolasa katar 2.2.0) — genen e sekcia „Privatnost thaj rețea“.

**Aplikacia live:** https://chiuta.github.io/Nexus-fara-frontiere/

![Screenshot (demo vorba)](screenshot.en.png)

## So si

Jekh chat klienti bi peskero server: e patrin si bi backend, bi contura thaj na bičhalel telemetria. Tu čhives ti peskere API keia, thaj e cerințe džan direkt andar ti browser ko provider so ligaljilo. Bi rețea thaj bi kheia ni šaies te vorbis le nijekhe modelosa.

## Funkcii

Verifikime ando kodo thaj, kana phenel „test“, ando headless browser (Chromium/Playwright) le **mockime** zumavipnasa — me ni kerdem čačipnaske vikisarde le providerenge API-enca.

- **Agent flows (2.0):** ando ⛓ Flows keres jekh lanț e pașengo (instrukcia le modeloske, lokalo instrument, kontrola le retry/stop/warn), pelas les lokalo pas po pas thaj lesa jekh kompleto log (exportibilo .md). Limite: 12 pașa, 20 vikisarde le modelosko, 3 retry. JSON šabloni so šaj te del pen (bi keia). E pașa instrukcie bičhalen o text le provideroske le vorbako akanutne; e instrumente thaj e kontrole armanen ando browser.
- Štar provideri: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) thaj „Custom“ (sako OpenAI-compatible endpoint: Ollama, LM Studio, OpenRouter, thaj aver).
- SSE streaming le Anthropic-oske thaj le OpenAI/compatible-oske (test). **Google ni kerel streaming**: o zumavipen avel kompleto, ando agor.
- Buton „Stop“ (anulinel e cerința; o partialo text armanel, markime sar „stopime“) thaj automatiko abort palo 5 minute bi nijekh zumavipen.
- Agenții (personas): General, Code, Cowork, Research + ti peskere agenții (anav, system prompt, provider, model). **„Code“ thaj „Cowork“ si numai personas**: system prompts opral e publike modelurea ando API, na integrări le produktenca Codex vaj Claude Cowork.
- Peskero minimalo Markdown: heading-ia, liste, bold/italic, inline code thaj bloci kodosko (le „Copy“), linkuri `http(s)`. Bi tabele, bi pozi. Sako HTML ando zumavipena sikavel pes sar text; e pozi `![](…)` ni loadin pes, aľisa jekh zumavipen ni šaj te kerel cerinți ko trito (testime le payloads: `<img onerror>`, `javascript:`, raw HTML, `<script>`, `<svg onload>`, `<iframe>`).
- Buteder vorbe ando `localStorage`, editibilo titlu, sikavipen; kheraipe ando sidebar pala titlu thaj text (bi diakritike thaj bi diferența maj/mik).
- „⇩ MD“ rakhel e vorba akanutni sar Markdown file (bi keia; jekh keiya so araćol ando text si maskime); o printing (Ctrl+P) kerel numai e vorba akanutni, pe parno fondo.
- JSON export/import (vorbi thaj agenții, **bi keia**), le sanitizarea le importime file.
- E lista le modelurengi si editibili thaj šaj te loadinel pes pale katar o API le provideroski, ti keiyasa.
- „Šuv avri e keiya“ per provider thaj „Šuv avri sa e lokale datuma“.
- Ghidare ando anglutno xaipe: o xoli state sikavel e API key so ni si thaj putrel o Settings katar jekh buton; o text so tu ćhinjal ni našel te našti si e keiya.
- Eksplicite mesaje e greshengere pala 401, 403, 404, 429 (le `Retry-After` te sikavel les o provider), 5xx, greshi maškar o stream thaj rețea/CORS/CSP (test).

## Ghidari e xaipnaske

1. Putar e patrin (vaj `index.html` lokalo) thaj dab **⚙ Settings**.
2. Ker genav o avisment opre, pale pastrav e API keya le provideroske so kames (o buton „sikav“ sikavel la). Xasnav jekh dedikato key le limita le xarčoske.
3. Dab **Test connection** (kerel jekh minimalo cerința thaj abortil la ko anglutno fragment e textosko).
4. Te o anav le modelosko so sas phendo ni mai si, dab **Update model list** vaj lekh o anav direkt ando fieldo „Model“.
5. Phand o Settings, dab **+ New conversation**, ćin o agent, provider thaj model katar e opreutni bara thaj ćhin e mesaj (Enter bičhalel, Shift+Enter nevi rig).
6. **Stop** arakhel jekh zumavipen so džal.
7. **Export** rakhel e vorbi thaj e agenții ando jekh JSON file; **Import** čhivel len (ni ćhivel len pe than) andar jekh file. Import numai file so pativares: o prompt le importime agentosko ankalavel e zumavipena le modelosko.

## Privatnost thaj rețea

**So armanel ando browser**
- `localStorage`: vorbi, agenții, setări thaj **API keia, ando clear text (bi šifrimen)**. Te `localStorage` si blokimo vaj pherdo (ex. private mode), e aplikacia kerel buti ande memoria thaj phenel tuke so ni rakhel pes khanči.
- E keia šaj te genel len sako kas si access ko profil le browserosko, malicioze extensii vaj jekh posibilo XSS. Mersura le lime: CSP (tele), sa o content ando zumavipena si escaped, o import si sanitizime. Von ni nakhaven o risko: ma xasnav e aplikacia pe publike/partajime kompjutera, xasnav dedikate keia thaj retrag len te si tuke dubi.
- O export ni ćhivel keia (verifikime; te jekh rakhlo key araćol ma ando text le vorbako, si maskime ko export). E exportime vorbi šaj te len so ćhines tu.

**So nikljol andar o browser thaj kaj** (numai kana bičhales mesaj, testines e conexiuna vaj aktualizines e lista le modelurengi)
- Anthropic: `https://api.anthropic.com/v1/messages` thaj `/v1/models`. O key džal ando header `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` thaj `/v1/models`. Header `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` thaj `/v1beta/models`. O key džal ando header `x-goog-api-key` (na ando URL).
- Custom: ti URL + `/v1/chat/completions` thaj `/v1/models`; o key, te ćhives jekh, džal sar Bearer ko adava URL. `http://` si primime numai pala `localhost`/`127.0.0.1`.
- Le sako mesaj si bičhade ko provider: o key, o system prompt le agentosko thaj e istoria e vorbako (e palutne 100 mesaje, maximum ~300.000 karaktere; te si ćhindo, e aplikacia phenel tuke). Pašlon e politici e datengere le provideroske so ćindan.
- Naj aver hosturi: bi telemetria, bi CDN, bi avrutno font vaj script. E linkuri ando zumavipena putren pen numai le klikosa (`noopener noreferrer`), thaj e patrin manglol `referrer: no-referrer`.

**O header `anthropic-dangerous-direct-browser-access`**: o API Anthropic ni primil sar default e CORS vikisarde andar o browser, chiar sas jekh key ande jekh web patrin si riskanto. O header si ti eksplicita konfirmacia kă primis adava risko. E aplikacia bičhalel les kă aver ni šaj te vorbil le Anthropic andar jekh single HTML file.

**Content-Security-Policy** (ando `<meta>`): e scriptura si permise numai pe baza le hash-eski le script e patrinako (nijekh injectime `<script>` ni ruminel); `connect-src` si limitime ke trin API plus `localhost`/`127.0.0.1` (sako port); bi avrutne pozi, fonturi, iframe vaj formulare. Inline style si permise (`style-src 'unsafe-inline'`), kă e aplikacia kerel `style` atributi.

### 1.2.1 — 2026-10-22
- O titlu e patrinako thaj e meta tag-urile description/Open Graph džan akana pala e čhib e interface-eski.

### Avrutno custom endpoint (OpenRouter, DeepSeek, Mistral, thaj aver)

Le CSP so avel, jekh custom endpoint kerel buti numai pe `localhost`/`127.0.0.1`. Pala jekh avrutno host, o CSP trubul te slabinel pes — thaj adava slabinel e protekcia le keiengiri (jekh injectime script šaj te bičhalel e keia ko adava host, sar dur sar o script šaj te ruminel; o hash ando `script-src` ankalavel adava, ama e apărarea si jekh-nivelosko). Te ćhiv but kames:

1. Download `index.html` thaj putar les ando jekh editor.
2. Ando tag `<meta http-equiv="Content-Security-Policy" …>` ćhiv ti host ko `connect-src`, sar ex. `https://openrouter.ai`.
3. **Ma ćhin khanči ando bloko `<script>`**: o hash ando CSP ni mai kerel match thaj e patrin ni starteil. Te ćhines e script, kalkulin pale o hash SHA-256 thaj ćhiv les pe than ando `script-src`.
4. Putar o file lokalo (vaj publikin ti peskeri kopia).

Pala Ollama: starteil les le variabila `OLLAMA_ORIGINS` setime ko origin e patrinako (ex. `https://chiuta.github.io`), aver o browser blokinel o zumavipen (CORS). Katar e patrin publikime pe HTTPS, `http://localhost` si permiso le browserenca sar excepcia; jekh adresa le lokale rețeaki `http://192.168.x.x` na.

## Šifrarea e API-keiengiri le parolasa (katar 2.1.0, opcionali)

Ando ⚙ Settings si jekh kartela „Password protection“. **Sar default mučhli**: e keia armanen ando `localStorage` ando clear text, sar phendo opral.

- Kana phares la, e keia čhide akana si šifrime le **AES-256-GCM**, le jekhe key kerdo katar ti parola prin **PBKDF2-SHA256, 600.000 iterații thaj jekh salt e 16 baita ando hazarda**, thaj rakhle sar jekh plic ando `nexus:aik-vault`. E setări rakhle ando `nexus:settings` ni mai si keia. E kopia ando clear text si ćhivdi pe than numai palo plic sas genime pale thaj deșifrime le baxtasa (migrarea bi xasaripen). „Turn off protection“ boldel e keia ando normalo setări palo so konfirmis e parola.
- Kana putres, e aplikacia manglel e parola (šaj te phandes o dialogo; e keia armanen nedisponibile thaj šaj te deblocinen pes andar Settings). E deblocime keia trajin numai ande memoria; „Lock now“ čhivel len avri.
- **Čače limite:** e komponenta si cini thaj **ni sas auditime katar o trito**; e parola ni šaj te recuperin pes (te bistres la, čhiv pale e keia); ni arakhel katar jekh malicioso script vaj extensia so kerel buti ando patrin sar dur sar e keia si deblocime; jekh cini parola šaj te ghicin pes offline. O text e kartelako si ando romanikani thaj anglikani čhib (e avera čhiba boldon pe anglikani).
- „Šuv avri sa e lokale datuma“ lel avri vi o vault. Testuri: `node tests/keyvault-core.test.mjs` thaj `node tests/keyvault-ui.test.mjs`.
- Čhiba: e kartela thaj e dialogurea si disponibile ande sa e 8 čhiba e interface-eske (RO thaj EN ćhindine vastesa; FR/IT/ES/PT/DE/HU si **mašinake prevedime, ni verifikime katar e nativa vorbitorea**). Test: `node tests/keyvault-i18n.test.mjs`. O avisment „rakhlo ando clear text“ ando Settings pomenil akana ni e opcionali šifrarea ande sakone čhib.

## Nexus fără frontiere vs. AI Liber

Duj si single-file chat front-endurea thaj pharon pen ando kotor „chat le peskere API keiasa“; kerde len alag chiar. **Nexus** si o bućarno instrument le manušenge so si len dija e keia: agenții (personas), agent flows, Anthropic / OpenAI / Google / „Custom“. **AI Liber** si o putardo vudar: bi-plată modelurea bi contos (Pollinations, DuckDuckGo, AI Horde), jekh ghid e bi-plată AI-enge, quiz, ideji de prompts, WebLLM ando browser, thaj buteder provideri (Groq, Mistral, OpenRouter, Perplexity...), ama bi agenții thaj bi flows. Dikh vi: https://chiuta.github.io/AI-Liber/

## Limite thaj avisment

- E anava le modelurengere paćol but. E sugestii ando aplikacia (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) sas verifikime vastesa ando oficialo dokumentacia ko 2026-10-08 thaj šaj te si purane; me ni garantisinav len disponibilitatea pala ti contos, ni e preturi. Te xasnyas jekh maj purani versia, e modelurea rakhle ando Settings thaj ande purane vorbi šaj te ni mai si: paluv len.
- Me ni testisardem le čače API-enca (xasnyem numai mockime zumavipena). Čače specificitatea le providerengeri (CORS pe varesave endpointuri, parametri refuzime katar varesave modelurea) šaj te avel.
- Limita fiksa e 4096 output token-engiri ko Anthropic. Bi tool calls, bi attachments/pozi, bi web search.
- Lungi vorbi: bičhalen pes numai e palutne mesaje (dikh opral); `localStorage` si sar ~5 MB — kana nakhel, lel avisment thaj e vorbi ni mai rakhen pes: exportin len.
- O zumavipen le modelosko šaj te si fals, kerdo vaj ni potrivit; verifikin les angla te pativares les. O text le linkoski so sikavel pes šaj te si aver katar e čači adresa (e adresa arakhel pes kana ćhives o mouse, ando `title`).
- E xarča e vikisarde si ti; e aplikacia ni limitinel e xarča.
- Personalo proiekti, dino „sar si“, bi garantii.

## Rulinav lokalo / offline

Download `index.html` thaj putar les ando browser. E patrin starteil bi internet, ama o chat kamel rețea (vaj jekh lokalo model, sar ex. Ollama pe `localhost`).

## Istoria / Changelog

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: touch targets thaj minimalo mărime e textosko.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iterații, protekcia anti-clickjacking.

- 1.2.3 — 2026-10-22: E duj window.confirm prompts (šuv avri vorba, šuv avri sa e datuma) si pe than le dialogurea ando patrin; e heading-ia ando zumavipena le modelosko ni mai keren but h1/h2 ando patrin; text ≥ 12 px thaj maj bare footer linkuri pe mobile.

- 1.2.2 — 2026-10-22: **fix**: o text exemplo ando fieldo Base URL („or“) džal akana pala e čhib so ćindan.
### 1.1.0 — 2026-10-14
- Backup thaj etichetarea e datengiri (fff-kit).

### 1.0.0 — 12 oktombri 2026
- E versia thaj e data le palutne aktualizarea sikavel pes ando aplikacia (tele katar o field le mesajoski).

### 11.10.2026 (o trito update) — 11 oktombri 2026
- Fixime: te bičhaldyas o anglutno mesaj bi API key (vaj bi endpoint/model), o text so ćhindyas xasyol; akana armanel ando input field, thaj e notificarea phenel adava.
- O xoli state sikavel jekh anglutno pașo le buton „Putar Settings“ sar dur sar nijekh provider ni si lesko rakhlo key (vaj endpoint); našel kana ćhives jekh.

### 11.10.2026 (o duito update) — 11 oktombri 2026
- Kheraipe ande vorbi (titlu thaj text), export e akanutne vorbako ando Markdown thaj print style le vorbake.

### 11.10.2026 — 11 oktombri 2026
- Accessibility: jekh single h1 heading ando bučarno than (o katar o sidebar sas garuvdo pe mobile); axe kontrola bi violații pe 1280 thaj 360 px.
- E sugestii le modelurengere armanen kodola verifikime ko 2026-10-08 (e data sikavel pes ando aplikacia); ni sas verifikime pale ko 11.10.2026 — dikh e lista ando Settings vaj le „Update model list“.

## Licenca

MIT — dikh o file LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf

## Rezumato

Nexus fără frontiere si jekh single-file, romanikani-čhibako multi-provider AI chat klienti: Anthropic, OpenAI, Google Gemini vaj sako OpenAI-compatible endpoint, vikisardo direkt katar ti browser (SSE streaming le Anthropic-oske thaj OpenAI-compatible-oske; Gemini ni kerel streaming). Si bi server thaj bi telemetria, ama na si offline: e mesaje thaj e istoria džan direkt ko provider so ćindan, thaj e API keia rakhen pes bi šifrarea ando localStorage. Jekh strikto CSP limitinel e conexiuna ke trin API plus localhost; e avrutne custom endpointuri kamen editarea e CSP-eski ando jekh lokalo kopia (dokumentime). O Markdown si renderime le jekhe cine escaping rendereriosa (testime pala XSS payloads); o export ni ćhivel keia. „Code“ thaj „Cowork“ si personas, na integrări. Testime numai le mockime API zumavipenca.
