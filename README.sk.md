# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stav:** stabilná (2.2.0). Voliteľné šifrovanie API kľúčov heslom je nové a **neprešlo auditom tretej strany**.

**Offline:** nie. Rozhranie sa po prvej návšteve načíta offline, ale každá správa vyžaduje sieťové pripojenie k zvolenému poskytovateľovi (alebo k lokálnemu koncovému bodu, ako je Ollama).

Osobný AI chatový rozbočovač v jedinom súbore HTML: rozprávate sa priamo z prehliadača s Anthropic, OpenAI, Google alebo s koncovým bodom kompatibilným s OpenAI. **Nie je to offline aplikácia** a vaše kľúče sú v prehliadači, predvolene nešifrované (voliteľné šifrovanie heslom od verzie 2.2.0) — prečítajte si časť „Súkromie a sieť“.

**Živá aplikácia:** https://chiuta.github.io/Nexus-fara-frontiere/

![Snímka obrazovky (ukážková konverzácia)](screenshot.en.png)

## Čo to je

Chatový klient bez vlastného servera: stránka nemá backend, žiadne účty a neodosiela telemetriu. Zadávate vlastné API kľúče a požiadavky idú priamo z vášho prehliadača k zvolenému poskytovateľovi. Bez siete a bez kľúča sa s nijakým modelom rozprávať nedá.

## Funkcie

Overené v kóde a tam, kde je uvedené „test“, v bezhlavom prehliadači (Chromium/Playwright) so **simulovanými** odpoveďami — reálne volania API poskytovateľov som nespúšťal.

- **Toky agentov (2.0):** v časti ⛓ Toky zostavíte reťazec krokov (inštrukcia modelu, lokálny nástroj, kontrola s opakovaním/zastavením/upozornením), spustíte ho lokálne krok za krokom a dostanete úplný záznam (exportovateľný ako .md). Limity: 12 krokov, 20 volaní modelu, 3 opakovania. Zdieľateľné šablóny JSON (bez kľúčov). Kroky s inštrukciou odosielajú text poskytovateľovi aktuálnej konverzácie; nástroje a kontroly zostávajú v prehliadači.
- Štyria poskytovatelia: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) a „Vlastný“ (ľubovoľný koncový bod kompatibilný s OpenAI: Ollama, LM Studio, OpenRouter atď.).
- Streamovanie SSE pre Anthropic a pre OpenAI/kompatibilné (test). **Google nestreamuje**: odpoveď sa zobrazí celá, na konci.
- Tlačidlo „Stop“ (zruší požiadavku; čiastočný text zostane, označený ako „zastavené“) a automatické prerušenie po 5 minútach bez akejkoľvek odpovede.
- Agenti (persóny): Všeobecný, Kód, Cowork, Výskum + vaši vlastní agenti (názov, systémový prompt, poskytovateľ, model). **„Kód“ a „Cowork“ sú iba persóny**: systémové prompty nad verejnými modelmi v API, nie integrácie s produktmi Codex alebo Claude Cowork.
- Vlastný minimálny Markdown: nadpisy, zoznamy, tučné/kurzíva, riadkový kód a bloky kódu (s „Kopírovať“), odkazy `http(s)`. Žiadne tabuľky, žiadne obrázky. Akýkoľvek HTML v odpovediach sa zobrazí ako text; obrázky `![](…)` sa nenačítajú, takže odpoveď nemôže spustiť požiadavky na tretie strany (testované s payloadmi: `<img onerror>`, `javascript:`, surový HTML, `<script>`, `<svg onload>`, `<iframe>`).
- Viac konverzácií v `localStorage`, upraviteľný názov, mazanie; vyhľadávanie v bočnom paneli podľa názvu a textu (bez ohľadu na diakritiku a veľkosť písmen).
- „⇩ MD“ uloží aktuálnu konverzáciu ako súbor Markdown (bez kľúčov; kľúč, ktorý sa objaví v texte, sa zamaskuje); tlač (Ctrl+P) vytvorí iba aktuálnu konverzáciu, na bielom pozadí.
- Export/import JSON (konverzácie a agenti, **bez kľúčov**), so sanitizáciou importovaného súboru.
- Zoznam modelov je upraviteľný a dá sa znovu načítať z API poskytovateľa s vaším kľúčom.
- „Odstrániť kľúč“ pre každého poskytovateľa a „Odstrániť všetky lokálne údaje“.
- Navádzanie pri prvom použití: prázdny stav upozorní na chýbajúci API kľúč a tlačidlom otvorí Nastavenia; napísaný text sa pri chýbajúcom kľúči nestratí.
- Explicitné chybové hlásenia pre 401, 403, 404, 429 (s `Retry-After`, ak ho poskytovateľ sprístupňuje), 5xx, chyby uprostred streamu a sieť/CORS/CSP (test).

## Používateľská príručka

1. Otvorte stránku (alebo lokálne `index.html`) a stlačte **⚙ Nastavenia**.
2. Prečítajte si upozornenie navrchu, potom vložte API kľúč požadovaného poskytovateľa (tlačidlo „zobraziť“ ho odkryje). Použite vyhradený kľúč s limitom výdavkov.
3. Stlačte **Otestovať pripojenie** (odošle minimálnu požiadavku a pri prvom fragmente textu ju preruší).
4. Ak navrhovaný názov modelu už neexistuje, stlačte **Aktualizovať zoznam modelov** alebo zadajte názov priamo do poľa „Model“.
5. Zatvorte Nastavenia, stlačte **+ Nová konverzácia**, v hornej lište vyberte agenta, poskytovateľa a model a napíšte správu (Enter odošle, Shift+Enter nový riadok).
6. **Stop** preruší odpoveď, ktorá práve prebieha.
7. **Export** uloží konverzácie a agentov do súboru JSON; **Import** ich pridá (nenahradí) zo súboru. Importujte iba súbory, ktorým dôverujete: prompt importovaného agenta ovplyvňuje odpovede modelu.

## Súkromie a sieť

**Čo zostáva v prehliadači**
- `localStorage`: konverzácie, agenti, nastavenia a **API kľúče, v čistom texte (nešifrované)**. Ak je `localStorage` zablokovaný alebo plný (napr. súkromný režim), aplikácia beží v pamäti a upozorní vás, že sa nič neukladá.
- Kľúče môže prečítať ktokoľvek s prístupom k profilu prehliadača, škodlivé rozšírenia alebo prípadné XSS. Prijaté opatrenia: CSP (nižšie), všetok obsah v odpovediach je escapovaný, import sa sanitizuje. Riziko neodstraňujú: nepoužívajte aplikáciu na verejných/zdieľaných počítačoch, používajte vyhradené kľúče a pri pochybnostiach ich zrušte.
- Export neobsahuje kľúče (overené; ak sa uložený kľúč napriek tomu objaví v texte konverzácie, pri exporte sa zamaskuje). Exportované konverzácie môžu obsahovať čokoľvek, čo ste napísali.

**Čo opúšťa prehliadač a kam** (iba keď odošlete správu, otestujete pripojenie alebo aktualizujete zoznam modelov)
- Anthropic: `https://api.anthropic.com/v1/messages` a `/v1/models`. Kľúč ide v hlavičke `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` a `/v1/models`. Hlavička `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` a `/v1beta/models`. Kľúč ide v hlavičke `x-goog-api-key` (nie v URL).
- Vlastný: vaša URL + `/v1/chat/completions` a `/v1/models`; kľúč, ak ste ho nastavili, ide ako Bearer na túto URL. `http://` sa akceptuje iba pre `localhost`/`127.0.0.1`.
- S každou správou sa poskytovateľovi odošle: kľúč, systémový prompt agenta a história konverzácie (posledných 100 správ, najviac ~300 000 znakov; ak sa skráti, aplikácia vám to oznámi). Platia zásady spracovania údajov zvoleného poskytovateľa.
- Žiadni ďalší hostitelia: žiadna telemetria, žiadne CDN, žiadne externé písma ani skripty. Odkazy v odpovediach sa otvoria iba po kliknutí (`noopener noreferrer`) a stránka žiada `referrer: no-referrer`.

**Hlavička `anthropic-dangerous-direct-browser-access`**: API Anthropic predvolene odmieta volania CORS z prehliadača, práve preto, že kľúč na webovej stránke je rizikový. Hlavička je vaše výslovné potvrdenie, že toto riziko akceptujete. Aplikácia ju odosiela, pretože inak sa z jediného súboru HTML s Anthropic nedokáže rozprávať.

**Content-Security-Policy** (v `<meta>`): skripty sú povolené iba na základe hashu skriptu stránky (žiadna injekcia `<script>` sa nespustí); `connect-src` je obmedzený na tri API plus `localhost`/`127.0.0.1` (ľubovoľný port); žiadne externé obrázky, písma, iframe ani formuláre. Riadkové štýly sú povolené (`style-src 'unsafe-inline'`), pretože aplikácia generuje atribúty `style`.

### 1.2.1 — 2026-10-22
- Titulok stránky a meta značky popisu/Open Graph teraz nasledujú jazyk rozhrania.

### Externý vlastný koncový bod (OpenRouter, DeepSeek, Mistral atď.)

S dodávaným CSP funguje vlastný koncový bod iba na `localhost`/`127.0.0.1`. Pre externého hostiteľa treba CSP uvoľniť — a to oslabuje ochranu kľúčov (vložený skript by mohol poslať kľúče tomuto hostiteľovi, pokiaľ sa skript môže spustiť; hash v `script-src` tomu bráni, ale obrana je jednovrstvová). Ak to napriek tomu chcete:

1. Stiahnite si `index.html` a otvorte ho v editore.
2. Do značky `<meta http-equiv="Content-Security-Policy" …>` pridajte svojho hostiteľa do `connect-src`, napríklad `https://openrouter.ai`.
3. **Nič nemeňte v bloku `<script>`**: hash v CSP by už nesedel a stránka sa nespustí. Ak skript zmeníte, prepočítajte hash SHA-256 a nahraďte ho v `script-src`.
4. Otvorte súbor lokálne (alebo zverejnite vlastnú kópiu).

Pre Ollama: spustite ho s premennou `OLLAMA_ORIGINS` nastavenou na pôvod stránky (napr. `https://chiuta.github.io`), inak prehliadač odpoveď zablokuje (CORS). Zo stránky zverejnenej cez HTTPS prehliadače povoľujú `http://localhost` ako výnimku; adresa lokálnej siete `http://192.168.x.x` povolená nie je.

## Šifrovanie API kľúčov heslom (od verzie 2.1.0, voliteľné)

V ⚙ Nastaveniach je karta „Ochrana heslom“. **Predvolene vypnutá**: kľúče zostávajú v `localStorage` v čistom texte, ako je opísané vyššie.

- Keď ju zapnete, aktuálne zadané kľúče sa zašifrujú pomocou **AES-256-GCM**, s kľúčom odvodeným z vášho hesla cez **PBKDF2-SHA256, 600 000 iterácií a náhodnú 16-bajtovú soľ**, a uložia sa ako jedna obálka v `nexus:aik-vault`. Nastavenia uložené v `nexus:settings` potom neobsahujú žiadne kľúče. Kópia v čistom texte sa nahradí až po tom, čo sa obálka znovu prečíta a úspešne dešifruje (migrácia bez straty). „Vypnúť ochranu“ vráti kľúče do bežných nastavení po potvrdení hesla.
- Pri otvorení aplikácia žiada heslo (dialóg môžete zavrieť; kľúče zostanú nedostupné a dajú sa odomknúť v Nastaveniach). Odomknuté kľúče žijú iba v pamäti; „Zamknúť teraz“ ich zahodí.
- **Úprimné limity:** komponent je malý a **neprešiel auditom tretej strany**; heslo sa nedá obnoviť (ak ho zabudnete, zadajte kľúče znova); nechráni pred škodlivým skriptom alebo rozšírením bežiacim na stránke, kým sú kľúče odomknuté; krátke heslo sa dá uhádnuť offline. Text karty existuje v rumunčine a angličtine (ostatné jazyky sa vracajú k angličtine).
- „Odstrániť všetky lokálne údaje“ odstráni aj trezor. Testy: `node tests/keyvault-core.test.mjs` a `node tests/keyvault-ui.test.mjs`.
- Jazyky: karta a dialógy sú dostupné vo všetkých 8 jazykoch rozhrania (RO a EN písané ručne; FR/IT/ES/PT/DE/HU sú **strojové preklady, neoverené rodenými hovorcami**). Test: `node tests/keyvault-i18n.test.mjs`. Upozornenie „uložené v čistom texte“ v Nastaveniach teraz v každom jazyku spomína aj voliteľné šifrovanie.

## Nexus fără frontiere vs. AI Liber

Obidva sú jednosúborové chatové frontendy a prekrývajú sa v časti „chat s vlastným API kľúčom“; zámerne sa udržiavajú oddelene. **Nexus** je pracovný nástroj pre ľudí, ktorí už kľúče majú: agenti (persóny), toky agentov, Anthropic / OpenAI / Google / „Vlastný“. **AI Liber** sú otvorené dvere: bezplatné modely bez účtu (Pollinations, DuckDuckGo, AI Horde), sprievodca bezplatnými AI, kvíz, nápady na prompty, WebLLM v prehliadači a viac poskytovateľov (Groq, Mistral, OpenRouter, Perplexity...), ale bez agentov a tokov. Pozri aj: https://chiuta.github.io/AI-Liber/

## Limity a upozornenia

- Názvy modelov sa často menia. Návrhy v aplikácii (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) boli ručne skontrolované v oficiálnej dokumentácii 2026-10-08 a môžu byť zastarané; nezaručujem ich dostupnosť pre váš účet ani ceny. Ak ste používali staršiu verziu, modely uložené v Nastaveniach a v starých konverzáciách už nemusia existovať: zmeňte ich.
- Netestoval som s reálnymi API (použil som iba simulované odpovede). Môžu sa objaviť reálne zvláštnosti poskytovateľov (CORS na niektorých koncových bodoch, parametre, ktoré niektoré modely odmietajú).
- Pevný limit 4096 výstupných tokenov pre Anthropic. Žiadne volania nástrojov, žiadne prílohy/obrázky, žiadne webové vyhľadávanie.
- Dlhé konverzácie: odosielajú sa iba posledné správy (pozri vyššie); `localStorage` má zvyčajne ~5 MB — pri prekročení dostanete upozornenie a konverzácie sa už neukladajú: exportujte ich.
- Odpoveď modelu môže byť nesprávna, vymyslená alebo nevhodná; skontrolujte ju, skôr než sa na ňu spoliehate. Text zobrazeného odkazu sa môže líšiť od skutočnej adresy (adresa sa zobrazí po nabehnutí myšou, v `title`).
- Náklady na volania nesiete vy; aplikácia výdavky neobmedzuje.
- Osobný projekt, ponúkaný „tak, ako je“, bez záruk.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači. Stránka sa spustí bez internetu, ale chat vyžaduje sieť (alebo lokálny model, napr. Ollama na `localhost`).

## História / Zoznam zmien

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

- 1.2.3 — 2026-10-22: Dve výzvy window.confirm (odstrániť konverzáciu, vymazať všetky údaje) sú nahradené dialógmi na stránke; nadpisy v odpovediach modelu už na stránke nevytvárajú nadbytočné h1/h2; text ≥ 12 px a väčšie odkazy v pätičke na mobile.

- 1.2.2 — 2026-10-22: **oprava**: ukážkový text v poli Base URL („alebo“) teraz nasleduje zvolený jazyk.
### 1.1.0 — 2026-10-14
- Zálohovanie a označovanie údajov (fff-kit).

### 1.0.0 — 12. októbra 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (pod poľom pre správu).

### 11.10.2026 (tretia aktualizácia) — 11. októbra 2026
- Opravené: ak ste odoslali prvú správu bez API kľúča (alebo bez koncového bodu/modelu), napísaný text sa stratil; teraz zostane v poli na zadávanie a oznámenie to uvádza.
- Prázdny stav zobrazuje úvodný krok s tlačidlom „Otvoriť Nastavenia“, kým žiadny poskytovateľ nemá uložený kľúč (alebo koncový bod); po pridaní zmizne.

### 11.10.2026 (druhá aktualizácia) — 11. októbra 2026
- Vyhľadávanie v konverzáciách (názov a text), export aktuálnej konverzácie do Markdownu a štýl tlače pre konverzáciu.

### 11.10.2026 — 11. októbra 2026
- Prístupnosť: jediný nadpis h1 v hlavnej oblasti (ten v bočnom paneli bol na mobile skrytý); kontrola axe bez porušení pri 1280 a 360 px.
- Návrhy modelov zostávajú tie, ktoré boli overené 2026-10-08 (dátum sa zobrazuje v aplikácii); 11.10.2026 neboli znovu overené — skontrolujte zoznam v Nastaveniach alebo pomocou „Aktualizovať zoznam modelov“.

## Licencia

MIT — pozri súbor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Nexus fără frontiere je jednosúborový, rumunsky hovoriaci AI chatový klient pre viacerých poskytovateľov: Anthropic, OpenAI, Google Gemini alebo ľubovoľný koncový bod kompatibilný s OpenAI, volaný priamo z vášho prehliadača (streamovanie SSE pre Anthropic a kompatibilné s OpenAI; Gemini nestreamuje). Nemá server ani telemetriu, ale nie je offline: správy a história idú priamo k poskytovateľovi, ktorého si zvolíte, a API kľúče sú uložené nešifrované v localStorage. Prísne CSP obmedzuje pripojenia na tri API plus localhost; externé vlastné koncové body vyžadujú úpravu CSP v lokálnej kópii (zdokumentované). Markdown vykresľuje malý escapujúci renderer (testovaný proti payloadom XSS); export neobsahuje kľúče. „Kód“ a „Cowork“ sú persóny, nie integrácie. Testované iba so simulovanými odpoveďami API.
