# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultimum renovatum:** 2026-11-22

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilis (2.2.0). Occultatio clavium API per tesseram, quae optari potest, nova est et **a tertia parte non examinata est**.

**Sine rete:** minime. Interfacies post primam visitationem sine rete oneratur, sed quaeque nuntius nexum retis cum provisore electo (vel cum termino locali, velut Ollama) requirit.

Centrum colloquii personale cum intellegentia artificiali in uno fasciculo HTML: ex navigatro directe cum Anthropic, OpenAI, Google vel cum termino cum OpenAI congruente colloqueris. **Non est applicatio sine rete** et claves tuae in navigatro sunt, ex condicione non occultatae (occultatio per tesseram, quae optari potest, ab 2.2.0) — lege partem «Secretum et rete».

**Applicatio viva:** https://chiuta.github.io/Nexus-fara-frontiere/

![Imago scaenae (colloquium exemplare)](screenshot.en.png)

## Quid sit

Cliens colloquii sine servo proprio: pagina nullum backend, nullas rationes habet nec ullam telemetriam mittit. Claves API tuas ipse inseris, et petitiones directe ex navigatro tuo ad provisorem electum eunt. Sine rete et sine clave cum nullo exemplari colloqui potes.

## Facultates

Probatae in codice et, ubi «probatio» dicitur, in navigatro sine capite (Chromium/Playwright) cum responsis **simulatis** — vocationes veras ad API provisorum non feci.

- **Fluxus agentium (2.0):** in ⚙ Fluxus catenam graduum aedificas (mandatum exemplaris, instrumentum locale, verificatio cum iteratione/cessatione/monitione), eam localiter gradatim exsequeris et acta plena accipis (in .md exportabilia). Fines: 12 gradus, 20 vocationes exemplaris, 3 iterationes. Exemplaria JSON communicabilia (sine clavibus). Gradus mandati textum ad provisorem colloquii praesentis mittunt; instrumenta et verificationes in navigatro manent.
- Quattuor provisores: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) et «Custom» (quivis terminus cum OpenAI congruens: Ollama, LM Studio, OpenRouter, etc.).
- Fluxus SSE pro Anthropic et pro OpenAI/congruentibus (probatio). **Google non fluit**: responsum integrum in fine apparet.
- Bulla «Stop» (petitionem revocat; textus partialis manet, «interruptus» notatus) et abortus automaticus post 5 minuta sine ullo responso.
- Agentes (personae): General, Code, Cowork, Research + agentes tui proprii (nomen, mandatum systematis, provisor, exemplar). **«Code» et «Cowork» tantum personae sunt**: mandata systematis super exemplaribus publicis API, non integrationes cum productis Codex vel Claude Cowork.
- Markdown proprium minimum: tituli, indices, textus crassus/cursivus, codex in linea et trunci codicis (cum «Copy»), nexus `http(s)`. Nullae tabulae, nullae imagines. Quicumque HTML in responsis ut textus monstratur; imagines `![](…)` non onerantur, itaque responsum petitiones ad tertias partes excitare non potest (probatum cum oneribus: `<img onerror>`, `javascript:`, HTML crudum, `<script>`, `<svg onload>`, `<iframe>`).
- Multa colloquia in `localStorage`, titulus mutabilis, deletio; quaestio in latere per titulum et textum (sine discrimine diacriticorum et maiusculorum).
- «⇩ MD» colloquium praesens ut fasciculum Markdown servat (sine clavibus; clavis in textu apparens obtegitur); impressio (Ctrl+P) solum colloquium praesens in fundo albo gignit.
- Exportatio/importatio JSON (colloquia et agentes, **sine clavibus**), cum purgatione fasciculi importati.
- Index exemplarium mutabilis est et ex API provisoris, cum clave tua, rursus onerari potest.
- «Clavem delere» pro quoque provisore et «Omnia data localia delere».
- Ductus primi usus: status vacuus clavem API deficientem indicat et Optiones bulla aperit; textus scriptus non perit, si clavis deest.
- Nuntii erroris expliciti pro 401, 403, 404, 429 (cum `Retry-After`, si provisor id praebet), 5xx, erroribus in medio fluxu et rete/CORS/CSP (probatio).

## Manuale usus

1. Paginam aperi (vel `index.html` localiter) et preme **⚙ Optiones**.
2. Admonitionem in summo lege, deinde clavem API pro provisore optato insere (bulla «ostendere» eam detegit). Clavem dedicatam cum fine sumptuum utere.
3. Preme **Nexum probare** (petitionem minimam facit et ad primum fragmentum textus abortat).
4. Si nomen exemplaris propositum iam non exstat, preme **Indicem exemplarium renovare** vel nomen directe in campum «Exemplar» scribe.
5. Optiones claude, preme **+ Novum colloquium**, agentem, provisorem et exemplar e barra superiore elige et nuntium scribe (Enter mittit, Shift+Enter novam lineam facit).
6. **Stop** responsum in cursu interrumpit.
7. **Exportare** colloquia et agentes in fasciculum JSON servat; **Importare** ea ex fasciculo addit (non substituit). Fasciculos tantum fide dignos importa: mandatum agentis importati responsa exemplaris afficit.

## Secretum et rete

**Quid in navigatro manet**
- `localStorage`: colloquia, agentes, optiones et **claves API, textu aperto (non occultatae)**. Si `localStorage` impeditur vel plenum est (e.g. in modo privato), applicatio in memoria currit et te monet nihil servari.
- Claves legi possunt ab quovis qui profilum navigatri adit, ab extensionibus malignis vel ab XSS possibili. Remedia adhibita: CSP (infra), omnis contentus in responsis effugitur, importatio purgatur. Periculum non tollunt: applicatione in computris publicis/communibus ne utere, claves dedicatas utere easque, si dubitas, revoca.
- Exportatio nullas claves continet (verificatum; si clavis servata tamen in textu colloquii apparet, in exportatione obtegitur). Colloquia exportata quidquid scripsisti continere possunt.

**Quid navigatrum relinquit et quo** (tantum cum nuntium mittis, nexum probas vel indicem exemplarium renovas)
- Anthropic: `https://api.anthropic.com/v1/messages` et `/v1/models`. Clavis in capite `x-api-key` it.
- OpenAI: `https://api.openai.com/v1/chat/completions` et `/v1/models`. Caput `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` et `/v1beta/models`. Clavis in capite `x-goog-api-key` it (non in URL).
- Custom: URL tuum + `/v1/chat/completions` et `/v1/models`; clavis, si eam constituisti, ut Bearer ad illud URL it. `http://` tantum pro `localhost`/`127.0.0.1` accipitur.
- Cum quoque nuntio ad provisorem mittuntur: clavis, mandatum systematis agentis et historia colloquii (ultimi 100 nuntii, ad summum ~300 000 characteres; si truncatur, applicatio te monet). Politicae datorum provisoris electi valent.
- Alii hospites non sunt: nulla telemetria, nullum CDN, nulla littera vel scriptum externum. Nexus in responsis solum clicco aperiuntur (`noopener noreferrer`), et pagina `referrer: no-referrer` petit.

**Caput `anthropic-dangerous-direct-browser-access`**: API Anthropic ex condicione vocationes CORS ex navigatro recusat, idcirco quod clavis in pagina interretiali periculosa est. Caput est tua confirmatio explicita te hoc periculum accipere. Applicatio id mittit, quia aliter cum Anthropic ex uno fasciculo HTML colloqui non potest.

**Content-Security-Policy** (in `<meta>`): scripta solum ex hash scripti paginae permittuntur (nulla `<script>` iniecta exsequitur); `connect-src` ad tres API et `localhost`/`127.0.0.1` (quodvis ostium) circumscribitur; nullae imagines, litterae, iframes vel formae externae. Stili in linea permittuntur (`style-src 'unsafe-inline'`), quia applicatio attributa `style` generat.

### 1.2.1 — 2026-10-22
- Titulus paginae et metaetiquettae description/Open Graph nunc linguam interfaciei sequuntur.

### Terminus proprius externus (OpenRouter, DeepSeek, Mistral, etc.)

Cum CSP tradita, terminus proprius solum in `localhost`/`127.0.0.1` operatur. Pro hospite externo CSP remittenda est — et hoc tutelam clavium debilitat (scriptum iniectum claves ad illum hospitem mittere posset, dum scriptum currere potest; hash in `script-src` id prohibet, sed defensio est unius ordinis). Si tamen vis:

1. `index.html` deonera et in editore aperi.
2. In etiquetta `<meta http-equiv="Content-Security-Policy" …>` hospitem tuum ad `connect-src` adde, exempli gratia `https://openrouter.ai`.
3. **In pluteo `<script>` nihil muta**: hash in CSP non iam congrueret et pagina non incipiet. Si scriptum mutas, hash SHA-256 rursus computa et in `script-src` substitue.
4. Fasciculum localiter aperi (vel exemplar tuum proprium publica).

Pro Ollama: eum cum variabili `OLLAMA_ORIGINS` ad originem paginae constituta incipe (e.g. `https://chiuta.github.io`), alioquin navigatrum responsum impedit (CORS). Ex pagina per HTTPS publicata, `http://localhost` a navigatris ut exceptio permittitur; adresa retis localis `http://192.168.x.x` non permittitur.

## Occultatio clavium API per tesseram (ab 2.1.0, optabilis)

In ⚙ Optionibus est tabella «Tutela tesserae». **Ex condicione exstincta**: claves in `localStorage` textu aperto manent, ut supra descriptum est.

- Cum eam accendis, claves nunc insertae occultantur per **AES-256-GCM**, cum clave ex tessera tua derivata per **PBKDF2-SHA256, 600 000 iterationes et salem fortuitum 16 octetorum**, et ut una involucra in `nexus:aik-vault` servantur. Optiones in `nexus:settings` servatae tum nullas claves continent. Exemplar textu aperto solum substituitur postquam involucrum relectum et feliciter deciphratum est (migratio sine iactura). «Tutelam exstinguere» claves ad optiones ordinarias restituit postquam tesseram confirmasti.
- In apertura applicatio tesseram petit (dialogum dimittere potes; claves inaccessae manent et ex Optionibus reserari possunt). Claves reseratae in sola memoria vivunt; «Nunc claudere» eas abicit.
- **Fines sinceri:** pars parva est et **a tertia parte non examinata est**; tessera recuperari non potest (si eam oblivisceris, claves rursus insere); non tutatur contra scriptum malignum vel extensionem in pagina currentem dum claves reseratae sunt; tessera brevis extra rete divinari potest. Textus tabellae in lingua Romanica (Dacoromana) et Anglica exstat (aliae linguae ad Anglicam recurrunt).
- «Omnia data localia delere» etiam thesaurum removet. Probationes: `node tests/keyvault-core.test.mjs` et `node tests/keyvault-ui.test.mjs`.
- Linguae: tabella et dialogi in omnibus 8 linguis interfaciei praesto sunt (RO et EN manu scripti; FR/IT/ES/PT/DE/HU sunt **translationes machinales, a loquentibus nativis non verificatae**). Probatio: `node tests/keyvault-i18n.test.mjs`. Admonitio «textu aperto servatum» in Optionibus nunc etiam occultationem optabilem in omni lingua commemorat.

## Nexus fără frontiere contra AI Liber

Ambo sunt facies colloquii in uno fasciculo et in parte «cum clave API tua colloqui» inter se concurrunt; consulto separata servantur. **Nexus** est instrumentum operis pro hominibus qui iam claves habent: agentes (personae), fluxus agentium, Anthropic / OpenAI / Google / «Custom». **AI Liber** est ianua aperta: exemplaria gratuita sine ratione (Pollinations, DuckDuckGo, AI Horde), ductus ad intellegentias artificiales gratuitas, quaestionarium, ideae mandatorum, WebLLM in navigatro, et plures provisores (Groq, Mistral, OpenRouter, Perplexity...), sed nulli agentes nec fluxus. Vide etiam: https://chiuta.github.io/AI-Liber/

## Fines et admonitiones

- Nomina exemplarium saepe mutantur. Propositiones in applicatione (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) manu in documentatione officiali die 2026-10-08 verificatae sunt et exolevisse possunt; praesto esse pro ratione tua non spondeo, nec pretia. Si versione antiquiore usus es, exemplaria in Optionibus et in colloquiis veteribus servata fortasse iam non exstant: muta ea.
- Cum veris API non probavi (responsis simulatis solum usus sum). Proprietates verae provisorum (CORS in quibusdam terminis, parametri ab quibusdam exemplaribus reiecti) apparere possunt.
- Finis fixus 4096 signorum exitus pro Anthropic. Nullae vocationes instrumentorum, nulla adiuncta/imagines, nulla quaestio interretialis.
- Colloquia longa: solum ultimi nuntii mittuntur (vide supra); `localStorage` plerumque ~5 MB est — cum excedit, monitionem accipis et colloquia non iam servantur: exporta ea.
- Responsum exemplaris falsum, confictum vel ineptum esse potest; verifica antequam eo fidas. Textus nexus monstrati ab adresa vera differre potest (adresa super eum apparet, in `title`).
- Sumptus vocationum tui sunt; applicatio sumptus non limitat.
- Propositum personale, «ut est» oblatum, sine garantiis.

## Localiter / sine rete currere

`index.html` deonera et in navigatro aperi. Pagina sine interrete incipit, sed colloquium rete requirit (vel exemplar locale, e.g. Ollama in `localhost`).

## Historia / Index mutationum

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

- 1.2.3 — 2026-10-22: Duae interrogationes window.confirm (deletio colloquii, deletio omnium datorum) dialogis in pagina substituuntur; tituli in responsis exemplaris iam non h1/h2 additicios in pagina creant; textus ≥ 12 px et nexus pedis maiores in telephono mobili.

- 1.2.2 — 2026-10-22: **correctio**: textus exempli in campo Base URL («vel») nunc linguam electam sequitur.
### 1.1.0 — 2026-10-14
- Copia securitatis et notatio datorum (fff-kit).

### 1.0.0 — 12 octobris 2026
- Versio et dies ultimae renovationis in applicatione monstrantur (sub campo nuntii).

### 11.10.2026 (tertia renovatio) — 11 octobris 2026
- Correctum: si primum nuntium sine clave API (vel sine termino/exemplari) misisti, textus scriptus peribat; nunc in campo inserendi manet, et notificatio hoc dicit.
- Status vacuus gradum initialem cum bulla «Optiones aperire» monstrat quamdiu nullus provisor clavem (vel terminum) servatam habet; evanescit simulac unum addis.

### 11.10.2026 (secunda renovatio) — 11 octobris 2026
- Quaestio in colloquiis (titulus et textus), exportatio colloquii praesentis in Markdown et stilus impressionis pro colloquio.

### 11.10.2026 — 11 octobris 2026
- Accessibilitas: unus titulus h1 in area principali (is in latere in telephono mobili occultabatur); verificatio axe sine violationibus ad 1280 et 360 px.
- Propositiones exemplarium eaedem manent quae die 2026-10-08 verificatae sunt (dies in applicatione apparet); die 11.10.2026 non rursus verificatae sunt — indicem in Optionibus vel per «Indicem exemplarium renovare» inspice.

## Licentia

MIT — vide fasciculum LICENSE.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Nexus fără frontiere est cliens colloquii cum intellegentia artificiali, in uno fasciculo, lingua Romanica (Dacoromana) scriptus, multorum provisorum: Anthropic, OpenAI, Google Gemini vel quivis terminus cum OpenAI congruens, directe ex navigatro tuo vocati (fluxus SSE pro Anthropic et terminis cum OpenAI congruentibus; Gemini non fluit). Servum nullum et telemetriam nullam habet, sed sine rete non est: nuntii et historia directe ad provisorem a te electum eunt, et claves API non occultatae in localStorage servantur. CSP stricta nexus ad tres API et localhost circumscribit; termini proprii externi CSP in exemplari locali mutari requirunt (documentatum). Markdown a parvo reddente effugiente redditur (contra onera XSS probatum); exportatio nullas claves continet. «Code» et «Cowork» personae sunt, non integrationes. Solum cum responsis API simulatis probatum.
