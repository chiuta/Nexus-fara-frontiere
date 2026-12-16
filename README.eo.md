# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stato:** stabila (2.2.0). La laŭvola pasvorta ĉifrado de API-ŝlosiloj estas nova kaj **ne estis kontrolita de tria partio**.

**Senrete:** ne. La interfaco ŝargiĝas senrete post la unua vizito, sed ĉiu mesaĝo bezonas retan konekton al la elektita provizanto (aŭ al loka finpunkto, kiel Ollama).

Persona AI-babilcentro en unu HTML-dosiero: vi parolas rekte el la retumilo kun Anthropic, OpenAI, Google aŭ kun finpunkto kongrua kun OpenAI. **Ĝi ne estas senreta aplikaĵo** kaj viaj ŝlosiloj troviĝas en la retumilo, defaŭlte neĉifritaj (laŭvola pasvorta ĉifrado ekde 2.2.0) — legu la sekcion «Privateco kaj reto».

**Vivanta aplikaĵo:** https://chiuta.github.io/Nexus-fara-frontiere/

![Ekrankopio (demonstra konversacio)](screenshot.en.png)

## Kio ĝi estas

Babilklienta programo sen propra servilo: la paĝo havas neniun backend, neniujn kontojn kaj sendas neniun telemetrion. Vi enmetas viajn proprajn API-ŝlosilojn, kaj la petoj iras rekte de via retumilo al la elektita provizanto. Sen reto kaj sen ŝlosilo vi ne povas paroli kun neniu modelo.

## Funkcioj

Kontrolitaj en la kodo kaj, kie estas dirite «testo», en senkapa retumilo (Chromium/Playwright) per **imititaj** respondoj — mi ne faris realajn alvokojn al la API-oj de la provizantoj.

- **Agentaj fluoj (2.0):** en ⚙ Fluoj vi konstruas ĉenon de paŝoj (modela instrukcio, loka ilo, kontrolo kun reprovo/halto/averto), plenumas ĝin loke paŝon post paŝo kaj ricevas plenan protokolon (eksportebla .md). Limoj: 12 paŝoj, 20 modelaj alvokoj, 3 reprovoj. Komunigeblaj JSON-ŝablonoj (sen ŝlosiloj). La instrukciaj paŝoj sendas tekston al la provizanto de la nuna konversacio; la iloj kaj kontroloj restas en la retumilo.
- Kvar provizantoj: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) kaj «Custom» (ajna finpunkto kongrua kun OpenAI: Ollama, LM Studio, OpenRouter ktp.).
- SSE-fluado por Anthropic kaj por OpenAI/kongruaj (testo). **Google ne fluas**: la respondo aperas tuta, je la fino.
- Butono «Stop» (nuligas la peton; la parta teksto restas, markita «halte»), kaj aŭtomata ĉesigo post 5 minutoj sen ajna respondo.
- Agentoj (personoj): General, Code, Cowork, Research + viaj propraj agentoj (nomo, sistema prompto, provizanto, modelo). **«Code» kaj «Cowork» estas nur personoj**: sistemaj promptoj super la publikaj modeloj de la API, ne integriĝoj kun la produktoj Codex aŭ Claude Cowork.
- Propra minimuma Markdown: titoloj, listoj, grasa/kursiva, enliniaj kodoj kaj kodblokoj (kun «Copy»), ligiloj `http(s)`. Sen tabeloj, sen bildoj. Ĉia HTML en la respondoj montriĝas kiel teksto; la bildoj `![](…)` ne ŝargiĝas, tial respondo ne povas ekigi petojn al triaj partioj (testita per utilŝargoj: `<img onerror>`, `javascript:`, kruda HTML, `<script>`, `<svg onload>`, `<iframe>`).
- Multaj konversacioj en `localStorage`, redaktebla titolo, forigo; flanka serĉo laŭ titolo kaj teksto (indiferenta pri supersignoj kaj majuskloj).
- «⇩ MD» konservas la nunan konversacion kiel Markdown-dosieron (sen ŝlosiloj; ŝlosilo aperanta en la teksto estas maskita); presado (Ctrl+P) produktas nur la nunan konversacion, sur blanka fono.
- Eksporto/importo de JSON (konversacioj kaj agentoj, **sen ŝlosiloj**), kun purigado de la importita dosiero.
- La modellisto estas redaktebla kaj povas esti reŝargita el la API de la provizanto, per via ŝlosilo.
- «Forigi ŝlosilon» por ĉiu provizanto kaj «Forigi ĉiujn lokajn datumojn».
- Gvido por la unua uzo: la malplena stato montras la mankantan API-ŝlosilon kaj malfermas la Agordojn per butono; la tajpita teksto ne perdiĝas, se la ŝlosilo mankas.
- Eksplicitaj erarmesaĝoj por 401, 403, 404, 429 (kun `Retry-After`, se la provizanto ĝin elmontras), 5xx, eraroj meze de la fluo kaj reto/CORS/CSP (testo).

## Uzogvido

1. Malfermu la paĝon (aŭ `index.html` loke) kaj premu **⚙ Agordoj**.
2. Legu la averton supre, poste algluu la API-ŝlosilon por la dezirata provizanto (la butono «montri» malkaŝas ĝin). Uzu dediĉitan ŝlosilon kun elspezlimo.
3. Premu **Provi konekton** (ĝi faras minimuman peton kaj ĉesigas ĝin ĉe la unua tekstopeco).
4. Se la proponita modelnomo ne plu ekzistas, premu **Ĝisdatigi modellistan** aŭ tajpu la nomon rekte en la kampon «Modelo».
5. Fermu la Agordojn, premu **+ Nova konversacio**, elektu la agenton, provizanton kaj modelon en la supra breto kaj skribu la mesaĝon (Enter sendas, Shift+Enter nova linio).
6. **Stop** interrompas respondon en progreso.
7. **Eksporti** konservas la konversaciojn kaj agentojn en JSON-dosieron; **Importi** aldonas ilin (ne anstataŭigas) el dosiero. Importu nur dosierojn, kiujn vi fidas: la prompto de importita agento influas la respondojn de la modelo.

## Privateco kaj reto

**Kio restas en la retumilo**
- `localStorage`: konversacioj, agentoj, agordoj kaj **API-ŝlosiloj, en klara teksto (neĉifritaj)**. Se `localStorage` estas blokita aŭ plena (ekz. en privata reĝimo), la aplikaĵo funkcias en memoro kaj avertas vin, ke nenio estas konservata.
- La ŝlosilojn povas legi iu ajn kun aliro al la profilo de la retumilo, malicaj kromprogramoj aŭ ebla XSS. Prenitaj rimedoj: CSP (sube), la tuta enhavo en la respondoj estas eskapita, la importo estas purigata. Ili ne forigas la riskon: ne uzu la aplikaĵon en publikaj/komunaj komputiloj, uzu dediĉitajn ŝlosilojn kaj revoku ilin en kazo de dubo.
- La eksporto enhavas neniujn ŝlosilojn (kontrolite; se konservita ŝlosilo tamen aperas en la teksto de konversacio, ĝi estas maskita ĉe la eksporto). Eksportitaj konversacioj povas enhavi ĉion, kion vi skribis.

**Kio forlasas la retumilon kaj kien** (nur kiam vi sendas mesaĝon, provas la konekton aŭ ĝisdatigas la modellistan)
- Anthropic: `https://api.anthropic.com/v1/messages` kaj `/v1/models`. La ŝlosilo iras en la kapo `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` kaj `/v1/models`. Kapo `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` kaj `/v1beta/models`. La ŝlosilo iras en la kapo `x-goog-api-key` (ne en la URL).
- Custom: via URL + `/v1/chat/completions` kaj `/v1/models`; la ŝlosilo, se vi agordis unu, iras kiel Bearer al tiu URL. `http://` estas akceptata nur por `localhost`/`127.0.0.1`.
- Kun ĉiu mesaĝo estas sendataj al la provizanto: la ŝlosilo, la sistema prompto de la agento kaj la historio de la konversacio (la lastaj 100 mesaĝoj, maksimume ~300 000 signoj; se detranĉite, la aplikaĵo informas vin). Validas la datumpolitikoj de la elektita provizanto.
- Ne ekzistas aliaj gastigantoj: neniu telemetrio, neniu CDN, neniu ekstera tiparo aŭ skripto. Ligiloj en la respondoj malfermiĝas nur per klako (`noopener noreferrer`), kaj la paĝo petas `referrer: no-referrer`.

**La kapo `anthropic-dangerous-direct-browser-access`**: la API de Anthropic defaŭlte rifuzas CORS-alvokojn el la retumilo, ĝuste ĉar ŝlosilo en retpaĝo estas risko. La kapo estas via eksplicita konfirmo, ke vi akceptas tiun riskon. La aplikaĵo ĝin sendas, ĉar alie ĝi ne povas komuniki kun Anthropic el unu HTML-dosiero.

**Content-Security-Policy** (en `<meta>`): skriptoj estas permesataj nur surbaze de la haŝo de la paĝa skripto (neniu injektita `<script>` plenumiĝas); `connect-src` estas limigita al la tri API-oj plus `localhost`/`127.0.0.1` (ajna pordo); neniuj eksteraj bildoj, tiparoj, iframe-oj aŭ formularoj. Enliniaj stiloj estas permesataj (`style-src 'unsafe-inline'`), ĉar la aplikaĵo generas atributojn `style`.

### 1.2.1 — 2026-10-22
- La titolo de la paĝo kaj la metaetikedoj description/Open Graph nun sekvas la lingvon de la interfaco.

### Ekstera propra finpunkto (OpenRouter, DeepSeek, Mistral ktp.)

Kun la liverita CSP, propra finpunkto funkcias nur sur `localhost`/`127.0.0.1`. Por ekstera gastiganto la CSP devas esti malstriktigita — kaj tio malfortigas la protekton de la ŝlosiloj (injektita skripto povus sendi la ŝlosilojn al tiu gastiganto, kondiĉe ke la skripto povas ruliĝi; la haŝo en `script-src` malebligas tion, sed la defendo estas unuavica). Se vi tamen volas:

1. Elŝutu `index.html` kaj malfermu ĝin en redaktilo.
2. En la etikedo `<meta http-equiv="Content-Security-Policy" …>` aldonu vian gastiganton al `connect-src`, ekzemple `https://openrouter.ai`.
3. **Ne modifu ion ajn en la bloko `<script>`**: la haŝo en la CSP ne plu kongruus kaj la paĝo ne ekfunkcius. Se vi modifas la skripton, rekalkulu la SHA-256-haŝon kaj anstataŭigu ĝin en `script-src`.
4. Malfermu la dosieron loke (aŭ publikigu vian propran kopion).

Por Ollama: startigu ĝin kun la variablo `OLLAMA_ORIGINS` agordita al la origino de la paĝo (ekz. `https://chiuta.github.io`), alie la retumilo blokas la respondon (CORS). El la paĝo publikigita per HTTPS, `http://localhost` estas permesata de retumiloj kiel escepto; loka reta adreso `http://192.168.x.x` ne.

## Pasvorta ĉifrado de API-ŝlosiloj (ekde 2.1.0, laŭvola)

En ⚙ Agordoj estas karto «Pasvorta protekto». **Defaŭlte malŝaltita**: la ŝlosiloj restas en `localStorage` en klara teksto, kiel priskribite supre.

- Kiam vi ŝaltas ĝin, la nuntempe enmetitaj ŝlosiloj estas ĉifritaj per **AES-256-GCM**, kun ŝlosilo derivita el via pasvorto per **PBKDF2-SHA256, 600 000 iteracioj kaj hazarda 16-bajta salo**, kaj konservitaj kiel unu koverto en `nexus:aik-vault`. La agordoj konservitaj en `nexus:settings` tiam enhavas neniujn ŝlosilojn. La klartekstan kopion oni anstataŭigas nur post kiam la koverto estis relegita kaj sukcese malĉifrita (migrado sen perdo). «Malŝalti protekton» restarigas la ŝlosilojn en la ordinarajn agordojn post kiam vi konfirmas la pasvorton.
- Je la malfermo, la aplikaĵo petas la pasvorton (vi povas forsendi la dialogon; la ŝlosiloj restas nehaveblaj kaj povas esti malŝlositaj el la Agordoj). Malŝlositaj ŝlosiloj vivas nur en la memoro; «Ŝlosi nun» forigas ilin.
- **Honestaj limoj:** la komponento estas malgranda kaj **ne estis kontrolita de tria partio**; la pasvorto ne povas esti rekuperita (se vi forgesas ĝin, enmetu la ŝlosilojn denove); ĝi ne protektas kontraŭ malica skripto aŭ kromprogramo ruliĝanta en la paĝo dum la ŝlosiloj estas malŝlositaj; mallonga pasvorto povas esti divenebla eksterrete. La teksto de la karto ekzistas en la rumana kaj angla (aliaj lingvoj revenas al la angla).
- «Forigi ĉiujn lokajn datumojn» forigas ankaŭ la trezorejon. Testoj: `node tests/keyvault-core.test.mjs` kaj `node tests/keyvault-ui.test.mjs`.
- Lingvoj: la karto kaj la dialogoj haveblas en ĉiuj 8 interfacaj lingvoj (RO kaj EN skribitaj permane; FR/IT/ES/PT/DE/HU estas **maŝinaj tradukoj, ne kontrolitaj de denaskaj parolantoj**). Testo: `node tests/keyvault-i18n.test.mjs`. La averto «konservita en klara teksto» en la Agordoj nun mencias ankaŭ la laŭvolan ĉifradon en ĉiu lingvo.

## Nexus fără frontiere kontraŭ AI Liber

Ambaŭ estas unudosieraj babil-fasadoj kaj ili interkovras en la parto «babili per via propra API-ŝlosilo»; ili estas konscie tenataj apartaj. **Nexus** estas la laborilo por homoj, kiuj jam havas ŝlosilojn: agentoj (personoj), agentaj fluoj, Anthropic / OpenAI / Google / «Custom». **AI Liber** estas la malfermita pordo: senpagaj modeloj sen konto (Pollinations, DuckDuckGo, AI Horde), gvido pri senpagaj AI-oj, kvizo, promptaj ideoj, WebLLM en la retumilo, kaj pli multaj provizantoj (Groq, Mistral, OpenRouter, Perplexity...), sed neniaj agentoj nek fluoj. Vidu ankaŭ: https://chiuta.github.io/AI-Liber/

## Limoj kaj avertoj

- La nomoj de la modeloj ofte ŝanĝiĝas. La proponoj en la aplikaĵo (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) estis mane kontrolitaj en la oficiala dokumentaro la 2026-10-08 kaj povas esti malfreŝaj; mi ne garantias ilian disponeblon por via konto, nek la prezojn. Se vi uzis pli malnovan version, la modeloj konservitaj en la Agordoj kaj en malnovaj konversacioj eble ne plu ekzistas: ŝanĝu ilin.
- Mi ne testis per la realaj API-oj (mi uzis nur imititajn respondojn). Realaj apartaĵoj de la provizantoj (CORS ĉe iuj finpunktoj, parametroj rifuzitaj de iuj modeloj) povas aperi.
- Fiksa limo de 4096 eliraj ĵetonoj por Anthropic. Neniuj ilalvokoj, neniuj aldonaĵoj/bildoj, neniu retserĉo.
- Longaj konversacioj: sendiĝas nur la lastaj mesaĝoj (vidu supre); `localStorage` kutime havas ~5 MB — kiam ĝi estas superita, vi ricevas averton kaj la konversacioj ne plu estas konservataj: eksportu ilin.
- La respondo de modelo povas esti erara, elpensita aŭ netaŭga; kontrolu ĝin antaŭ ol fidi ĝin. La teksto de montrata ligilo povas diferenci de la reala adreso (la adreso aperas super ĝi, en `title`).
- La kostoj de la alvokoj estas viaj; la aplikaĵo ne limigas la elspezojn.
- Persona projekto, ofertata «tia, kia ĝi estas», sen garantioj.

## Ruli loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La paĝo ekfunkcias sen interreto, sed la babilo postulas reton (aŭ lokan modelon, ekz. Ollama sur `localhost`).

## Historio / Ŝanĝprotokolo

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma tekstogrando.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

- 1.2.3 — 2026-10-22: La du demandoj window.confirm (forigo de konversacio, forviŝo de ĉiuj datumoj) estas anstataŭigitaj per dialogoj en la paĝo; titoloj en modelaj respondoj ne plu kreas aldonajn h1/h2 en la paĝo; teksto ≥ 12 px kaj pli grandaj piedliniaj ligiloj en poŝtelefono.

- 1.2.2 — 2026-10-22: **korekto**: la ekzempla teksto en la kampo Base URL («aŭ») nun sekvas la elektitan lingvon.
### 1.1.0 — 2026-10-14
- Sekurkopio kaj etikedado de datumoj (fff-kit).

### 1.0.0 — 12 oktobro 2026
- La versio kaj la dato de la lasta ĝisdatigo montriĝas en la aplikaĵo (sub la mesaĝa kampo).

### 11.10.2026 (tria ĝisdatigo) — 11 oktobro 2026
- Korektita: se vi sendis la unuan mesaĝon sen API-ŝlosilo (aŭ sen finpunkto/modelo), la tajpita teksto perdiĝis; nun ĝi restas en la enmeta kampo, kaj la sciigo tion diras.
- La malplena stato montras komencan paŝon kun butono «Malfermi Agordojn» dum neniu provizanto havas konservitan ŝlosilon (aŭ finpunkton); ĝi malaperas, kiam vi aldonas unu.

### 11.10.2026 (dua ĝisdatigo) — 11 oktobro 2026
- Serĉo en konversacioj (titolo kaj teksto), eksporto de la nuna konversacio al Markdown kaj presa stilo por la konversacio.

### 11.10.2026 — 11 oktobro 2026
- Alirebleco: sola titolo h1 en la ĉefa areo (tiu en la flanka breto estis kaŝita en poŝtelefono); axe-kontrolo sen malobservoj je 1280 kaj 360 px.
- La modelproponoj restas tiuj kontrolitaj la 2026-10-08 (la dato aperas en la aplikaĵo); ili ne estis recontrolitaj la 11.10.2026 — kontrolu la liston en la Agordoj aŭ per «Ĝisdatigi modellistan».

## Licenco

MIT — vidu la dosieron LICENSE.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Nexus fără frontiere estas unudosiera, rumanlingva plurprovizanta AI-babilkliento: Anthropic, OpenAI, Google Gemini aŭ ajna finpunkto kongrua kun OpenAI, alvokataj rekte el via retumilo (SSE-fluado por Anthropic kaj finpunktoj kongruaj kun OpenAI; Gemini ne fluas). Ĝi havas neniun servilon kaj neniun telemetrion, sed ĝi ne estas senreta: mesaĝoj kaj historio iras rekte al la provizanto, kiun vi elektas, kaj la API-ŝlosiloj estas konservataj neĉifritaj en localStorage. Strikta CSP limigas konektojn al la tri API-oj plus localhost; eksteraj propraj finpunktoj postulas redakti la CSP en loka kopio (dokumentite). Markdown estas bildigata de malgranda eskapa bildigilo (testita kontraŭ XSS-utilŝargoj); la eksporto enhavas neniujn ŝlosilojn. «Code» kaj «Cowork» estas personoj, ne integriĝoj. Testita nur per imititaj respondoj de la API.
