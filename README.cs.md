# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stav:** stabilní (2.2.0). Volitelné šifrování API klíčů heslem je nové a **neprošlo auditem třetí strany**.

**Offline:** ne. Rozhraní se po první návštěvě načte offline, ale každá zpráva vyžaduje síťové připojení k vybranému poskytovateli (nebo k lokálnímu koncovému bodu, například Ollama).

Osobní AI chatovací centrum v jediném souboru HTML: z prohlížeče komunikujete přímo s Anthropic, OpenAI, Google nebo s koncovým bodem kompatibilním s OpenAI. **Není to offline aplikace** a vaše klíče jsou uložené v prohlížeči, ve výchozím stavu nešifrované (volitelné šifrování heslem od verze 2.2.0) — přečtěte si část „Soukromí a síť“.

**Živá aplikace:** https://chiuta.github.io/Nexus-fara-frontiere/

![Snímek obrazovky (ukázková konverzace)](screenshot.en.png)

## Co to je

Chatovací klient bez vlastního serveru: stránka nemá žádný backend, žádné účty a neodesílá žádnou telemetrii. Zadáváte vlastní API klíče a požadavky jdou přímo z vašeho prohlížeče k vybranému poskytovateli. Bez sítě a bez klíče nemůžete komunikovat s žádným modelem.

## Funkce

Ověřeno v kódu a tam, kde stojí „test“, v bezhlavém prohlížeči (Chromium/Playwright) s **předstíranými** (mock) odpověďmi — neprováděl jsem skutečná volání API poskytovatelů.

- **Agentní toky (2.0):** v ⛓ Toky sestavíte řetězec kroků (instrukce pro model, lokální nástroj, kontrola s opakováním/zastavením/varováním), spustíte ho lokálně krok za krokem a získáte úplný protokol (exportovatelný jako .md). Limity: 12 kroků, 20 volání modelu, 3 opakování. Sdílitelné šablony JSON (bez klíčů). Kroky s instrukcemi odesílají text poskytovateli aktuální konverzace; nástroje a kontroly zůstávají v prohlížeči.
- Čtyři poskytovatelé: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) a „Custom“ (libovolný koncový bod kompatibilní s OpenAI: Ollama, LM Studio, OpenRouter atd.).
- Streamování SSE pro Anthropic a pro OpenAI/kompatibilní (test). **Google nestreamuje**: odpověď se objeví celá, na konci.
- Tlačítko „Stop“ (zruší požadavek; částečný text zůstane, označený jako „zastaveno“) a automatické přerušení po 5 minutách bez jakékoli odpovědi.
- Agenti (persony): General, Code, Cowork, Research + vaši vlastní agenti (název, systémový prompt, poskytovatel, model). **„Code“ a „Cowork“ jsou pouze persony**: systémové prompty nad veřejnými modely v API, nikoli integrace s produkty Codex nebo Claude Cowork.
- Vlastní minimální Markdown: nadpisy, seznamy, tučné písmo/kurzíva, kód v řádku a bloky kódu (s „Kopírovat“), odkazy `http(s)`. Žádné tabulky, žádné obrázky. Jakýkoli HTML v odpovědích se zobrazí jako text; obrázky `![](…)` se nenačítají, takže odpověď nemůže vyvolat požadavky na třetí strany (testováno s nebezpečnými vstupy: `<img onerror>`, `javascript:`, surový HTML, `<script>`, `<svg onload>`, `<iframe>`).
- Více konverzací v `localStorage`, upravitelný název, mazání; vyhledávání v postranním panelu podle názvu a textu (bez ohledu na diakritiku a velikost písmen).
- „⇩ MD“ uloží aktuální konverzaci jako soubor Markdown (bez klíčů; klíč, který se objeví v textu, je zamaskován); tisk (Ctrl+P) vytiskne pouze aktuální konverzaci, na bílém pozadí.
- Export/import JSON (konverzace a agenti, **bez klíčů**) s očištěním importovaného souboru.
- Seznam modelů je upravitelný a lze jej znovu načíst z API poskytovatele pomocí vašeho klíče.
- „Smazat klíč“ pro každého poskytovatele a „Smazat všechna lokální data“.
- Pokyny při prvním použití: prázdný stav upozorní na chybějící API klíč a tlačítkem otevře Nastavení; napsaný text se neztratí, pokud klíč chybí.
- Výslovné chybové zprávy pro 401, 403, 404, 429 (s `Retry-After`, pokud ho poskytovatel zveřejňuje), 5xx, chyby uprostřed streamu a síť/CORS/CSP (test).

## Uživatelská příručka

1. Otevřete stránku (nebo lokálně `index.html`) a stiskněte **⚙ Nastavení**.
2. Přečtěte si upozornění nahoře, poté vložte API klíč požadovaného poskytovatele (tlačítko „zobrazit“ ho odhalí). Použijte vyhrazený klíč s limitem útraty.
3. Stiskněte **Otestovat připojení** (odešle minimální požadavek a přeruší ho u prvního textového úryvku).
4. Pokud navržený název modelu již neexistuje, stiskněte **Aktualizovat seznam modelů** nebo zadejte název přímo do pole „Model“.
5. Zavřete Nastavení, stiskněte **+ Nová konverzace**, v horní liště vyberte agenta, poskytovatele a model a napište zprávu (Enter odešle, Shift+Enter nový řádek).
6. **Stop** přeruší probíhající odpověď.
7. **Export** uloží konverzace a agenty do souboru JSON; **Import** je přidá (nenahrazuje) ze souboru. Importujte pouze soubory, kterým důvěřujete: prompt importovaného agenta ovlivňuje odpovědi modelu.

## Soukromí a síť

**Co zůstává v prohlížeči**
- `localStorage`: konverzace, agenti, nastavení a **API klíče, v prostém textu (nešifrované)**. Pokud je `localStorage` zablokované nebo plné (např. anonymní režim), aplikace běží v paměti a upozorní vás, že se nic neukládá.
- Klíče může přečíst kdokoli s přístupem k profilu prohlížeče, škodlivá rozšíření nebo případný XSS. Přijatá opatření: CSP (níže), veškerý obsah v odpovědích je escapován, import je očištěn. Rizika neodstraňují: nepoužívejte aplikaci na veřejných/sdílených počítačích, používejte vyhrazené klíče a při pochybnostech je zrušte.
- Export neobsahuje žádné klíče (ověřeno; pokud se uložený klíč přesto objeví v textu konverzace, při exportu je zamaskován). Exportované konverzace mohou obsahovat cokoli, co jste napsali.

**Co opouští prohlížeč a kam** (jen když odešlete zprávu, otestujete připojení nebo aktualizujete seznam modelů)
- Anthropic: `https://api.anthropic.com/v1/messages` a `/v1/models`. Klíč jde v hlavičce `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` a `/v1/models`. Hlavička `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` a `/v1beta/models`. Klíč jde v hlavičce `x-goog-api-key` (ne v URL).
- Custom: vaše URL + `/v1/chat/completions` a `/v1/models`; klíč, pokud jste jej nastavili, jde jako Bearer na tuto URL. `http://` se přijímá pouze pro `localhost`/`127.0.0.1`.
- S každou zprávou se poskytovateli odesílá: klíč, systémový prompt agenta a historie konverzace (posledních 100 zpráv, nejvýše ~300 000 znaků; pokud je zkrácena, aplikace vás upozorní). Platí zásady nakládání s daty vybraného poskytovatele.
- Žádné další servery nejsou: žádná telemetrie, žádné CDN, žádné externí písmo ani skript. Odkazy v odpovědích se otevírají jen kliknutím (`noopener noreferrer`) a stránka žádá `referrer: no-referrer`.

**Hlavička `anthropic-dangerous-direct-browser-access`**: API Anthropic ve výchozím stavu odmítá volání CORS z prohlížeče, právě proto, že klíč na webové stránce je riziko. Hlavička je vaše výslovné potvrzení, že toto riziko přijímáte. Aplikace ji odesílá, protože jinak nemůže komunikovat s Anthropic z jediného souboru HTML.

**Content-Security-Policy** (v `<meta>`): skripty jsou povoleny pouze na základě hashe skriptu stránky (žádné vložení `<script>` se nespustí); `connect-src` je omezen na tři API plus `localhost`/`127.0.0.1` (libovolný port); žádné externí obrázky, písma, iframe ani formuláře. Inline styly jsou povoleny (`style-src 'unsafe-inline'`), protože aplikace generuje atributy `style`.

### 1.2.1 — 2026-10-22
- Titulek stránky a metaznačky popisu/Open Graph nyní sledují jazyk rozhraní.

### Externí vlastní koncový bod (OpenRouter, DeepSeek, Mistral atd.)

S dodávanou CSP funguje vlastní koncový bod jen na `localhost`/`127.0.0.1`. Pro externí hostitele je nutné CSP uvolnit — a to oslabuje ochranu klíčů (vložený skript by mohl poslat klíče tomuto hostiteli, pokud se skript může spustit; hash v `script-src` tomu brání, ale obrana je jednovrstvá). Pokud přesto chcete:

1. Stáhněte `index.html` a otevřete jej v editoru.
2. Do značky `<meta http-equiv="Content-Security-Policy" …>` přidejte svého hostitele do `connect-src`, například `https://openrouter.ai`.
3. **Neupravujte nic v bloku `<script>`**: hash v CSP by již nesouhlasil a stránka by se nespustila. Pokud skript upravíte, přepočítejte hash SHA-256 a nahraďte jej v `script-src`.
4. Otevřete soubor lokálně (nebo zveřejněte vlastní kopii).

Pro Ollama: spusťte ji s proměnnou `OLLAMA_ORIGINS` nastavenou na původ stránky (např. `https://chiuta.github.io`), jinak prohlížeč odpověď zablokuje (CORS). Ze stránky zveřejněné přes HTTPS prohlížeče povolují `http://localhost` jako výjimku; adresu místní sítě `http://192.168.x.x` nikoli.

## Šifrování API klíčů heslem (od 2.1.0, volitelné)

V ⚙ Nastavení je karta „Ochrana heslem“. **Ve výchozím stavu vypnuto**: klíče zůstávají v `localStorage` v prostém textu, jak je popsáno výše.

- Když ji zapnete, aktuálně zadané klíče se zašifrují pomocí **AES-256-GCM** s klíčem odvozeným z vašeho hesla pomocí **PBKDF2-SHA256, 600 000 iterací a náhodné 16bajtové soli** a uloží se jako jedna obálka v `nexus:aik-vault`. Nastavení uložená v `nexus:settings` pak neobsahují žádné klíče. Kopie v prostém textu se nahradí teprve poté, co je obálka zpětně přečtena a úspěšně dešifrována (migrace bez ztrát). „Vypnout ochranu“ vrátí klíče do běžného nastavení po potvrzení hesla.
- Při otevření aplikace požádá o heslo (dialog můžete zavřít; klíče zůstanou nedostupné a lze je odemknout v Nastavení). Odemčené klíče žijí jen v paměti; „Zamknout nyní“ je zahodí.
- **Upřímná omezení:** komponenta je malá a **neprošla auditem třetí strany**; heslo nelze obnovit (pokud na něj zapomenete, zadejte klíče znovu); nechrání před škodlivým skriptem nebo rozšířením běžícím na stránce, dokud jsou klíče odemčené; krátké heslo lze offline uhodnout. Text karty existuje v rumunštině a angličtině (ostatní jazyky se vrací k angličtině).
- „Smazat všechna lokální data“ odstraní i trezor. Testy: `node tests/keyvault-core.test.mjs` a `node tests/keyvault-ui.test.mjs`.
- Jazyky: karta a dialogy jsou dostupné ve všech 8 jazycích rozhraní (RO a EN psané ručně; FR/IT/ES/PT/DE/HU jsou **strojové překlady, neověřené rodilými mluvčími**). Test: `node tests/keyvault-i18n.test.mjs`. Upozornění „uloženo v prostém textu“ v Nastavení nyní v každém jazyce zmiňuje i volitelné šifrování.

## Nexus fără frontiere vs. AI Liber

Oba jsou jednosouborová chatovací front-endová rozhraní a překrývají se v části „chat s vlastním API klíčem“; jsou záměrně odděleny. **Nexus** je pracovní nástroj pro lidi, kteří už klíče mají: agenti (persony), agentní toky, Anthropic / OpenAI / Google / „Custom“. **AI Liber** jsou otevřené dveře: bezplatné modely bez účtu (Pollinations, DuckDuckGo, AI Horde), průvodce bezplatnými AI, kvíz, nápady na prompty, WebLLM v prohlížeči a další poskytovatelé (Groq, Mistral, OpenRouter, Perplexity...), ale žádní agenti ani toky. Viz také: https://chiuta.github.io/AI-Liber/

## Omezení a upozornění

- Názvy modelů se často mění. Návrhy v aplikaci (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) byly ručně zkontrolovány v oficiální dokumentaci dne 8. října 2026 a mohou být zastaralé; nezaručuji jejich dostupnost pro váš účet ani ceny. Pokud jste používali starší verzi, modely uložené v Nastavení a ve starých konverzacích již nemusí existovat: změňte je.
- Netestoval jsem se skutečnými API (použil jsem pouze předstírané odpovědi). Mohou se objevit skutečné zvláštnosti poskytovatelů (CORS u některých koncových bodů, parametry odmítané některými modely).
- Pevný limit 4096 výstupních tokenů pro Anthropic. Žádná volání nástrojů, žádné přílohy/obrázky, žádné vyhledávání na webu.
- Dlouhé konverzace: odesílají se jen poslední zprávy (viz výše); `localStorage` má obvykle ~5 MB — při překročení dostanete upozornění a konverzace se přestanou ukládat: exportujte je.
- Odpověď modelu může být chybná, vymyšlená nebo nevhodná; ověřte ji, než se na ni spolehnete. Text zobrazeného odkazu se může lišit od skutečné adresy (adresa se zobrazí při najetí myší, v `title`).
- Náklady na volání jdou za vámi; aplikace útratu neomezuje.
- Osobní projekt, poskytovaný „tak, jak je“, bez záruk.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Stránka se spustí bez internetu, ale chat vyžaduje síť (nebo lokální model, např. Ollama na `localhost`).

## Historie / Seznam změn

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

- 1.2.3 — 2026-10-22: Dva dotazy window.confirm (smazání konverzace, smazání všech dat) jsou nahrazeny dialogy na stránce; nadpisy v odpovědích modelu již nevytvářejí na stránce další h1/h2; text ≥ 12 px a větší odkazy v zápatí na mobilech.

- 1.2.2 — 2026-10-22: **oprava**: ukázkový text v poli Base URL („nebo“) nyní sleduje zvolený jazyk.
### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 1.0.0 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (pod polem pro zprávu).

### 11.10.2026 (třetí aktualizace) — 11. října 2026
- Opraveno: pokud jste odeslali první zprávu bez API klíče (nebo bez koncového bodu/modelu), napsaný text se ztratil; nyní zůstane v poli pro zadání a oznámení to uvádí.
- Prázdný stav zobrazuje úvodní krok s tlačítkem „Otevřít Nastavení“, dokud žádný poskytovatel nemá uložený klíč (nebo koncový bod); zmizí, jakmile jeden přidáte.

### 11.10.2026 (druhá aktualizace) — 11. října 2026
- Vyhledávání v konverzacích (název a text), export aktuální konverzace do Markdownu a tiskový styl pro konverzaci.

### 11.10.2026 — 11. října 2026
- Přístupnost: jediný nadpis h1 v hlavní oblasti (ten v postranním panelu byl na mobilech skrytý); kontrola axe bez porušení při 1280 a 360 px.
- Návrhy modelů zůstávají ty, které byly ověřeny 8. října 2026 (datum se zobrazuje v aplikaci); 11.10.2026 nebyly znovu ověřeny — zkontrolujte seznam v Nastavení nebo pomocí „Aktualizovat seznam modelů“.

## Licence

MIT — viz soubor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Nexus fără frontiere je jednosouborový, rumunsky psaný AI chatovací klient pro více poskytovatelů: Anthropic, OpenAI, Google Gemini nebo libovolný koncový bod kompatibilní s OpenAI, volaný přímo z vašeho prohlížeče (streamování SSE pro Anthropic a kompatibilní s OpenAI; Gemini nestreamuje). Nemá server ani telemetrii, ale není offline: zprávy a historie jdou přímo k poskytovateli, kterého si zvolíte, a API klíče jsou uloženy nešifrovaně v localStorage. Přísná CSP omezuje spojení na tři API plus localhost; externí vlastní koncové body vyžadují úpravu CSP v lokální kopii (zdokumentováno). Markdown vykresluje malý escapující renderer (testovaný proti XSS vstupům); export neobsahuje klíče. „Code“ a „Cowork“ jsou persony, nikoli integrace. Testováno pouze s předstíranými odpověďmi API.
