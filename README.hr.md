# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilna (2.2.0). Neobavezno šifriranje API ključeva lozinkom je novo i **nije ga revidirala treća strana**.

**Izvan mreže:** ne. Sučelje se nakon prvog posjeta učitava i izvan mreže, ali svaka poruka zahtijeva mrežnu vezu s odabranim pružateljem (ili s lokalnom krajnjom točkom poput Ollame).

Osobno središte za AI razgovor u jednoj HTML datoteci: iz preglednika razgovarate izravno s Anthropicom, OpenAI-jem, Googleom ili s krajnjom točkom kompatibilnom s OpenAI-jem. **To nije aplikacija za rad izvan mreže** i vaši ključevi stoje u pregledniku, prema zadanim postavkama nešifrirani (neobavezno šifriranje lozinkom od verzije 2.2.0) — pročitajte odjeljak „Privatnost i mreža”.

**Aplikacija uživo:** https://chiuta.github.io/Nexus-fara-frontiere/

![Snimka zaslona (demonstracijski razgovor)](screenshot.en.png)

## Što je to

Klijent za razgovor bez vlastitog poslužitelja: stranica nema pozadinski sustav, nema računa i ne šalje telemetriju. Unosite vlastite API ključeve, a zahtjevi idu izravno iz vašeg preglednika odabranom pružatelju. Bez mreže i bez ključa ne možete razgovarati ni s jednim modelom.

## Značajke

Provjereno u kodu i, gdje piše „test”, u pregledniku bez sučelja (Chromium/Playwright) s **simuliranim** odgovorima — nisam izvodio stvarne pozive prema API-jima pružatelja.

- **Agentski tokovi (2.0):** u ⛓ Tokovi gradite lanac koraka (uputa modelu, lokalni alat, provjera s ponavljanjem/zaustavljanjem/upozorenjem), izvodite ga lokalno korak po korak i dobivate potpun zapisnik (izvoziv kao .md). Ograničenja: 12 koraka, 20 poziva modela, 3 ponavljanja. Predlošci u JSON-u koje je moguće dijeliti (bez ključeva). Koraci s uputama šalju tekst pružatelju trenutnog razgovora; alati i provjere ostaju u pregledniku.
- Četiri pružatelja: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) i „Custom” (bilo koja krajnja točka kompatibilna s OpenAI-jem: Ollama, LM Studio, OpenRouter itd.).
- SSE strujanje za Anthropic i za OpenAI/kompatibilne (test). **Google ne podržava strujanje**: odgovor se pojavljuje cijeli, na kraju.
- Gumb „Stop” (otkazuje zahtjev; djelomični tekst ostaje, označen kao „zaustavljeno”) i automatski prekid nakon 5 minuta bez ikakvog odgovora.
- Agenti (persone): General, Code, Cowork, Research + vaši vlastiti agenti (naziv, sistemski prompt, pružatelj, model). **„Code” i „Cowork” samo su persone**: sistemski promptovi povrh javnih modela u API-ju, a ne integracije s proizvodima Codex ili Claude Cowork.
- Vlastiti minimalni Markdown: naslovi, popisi, podebljano/kurziv, kôd u retku i blokovi koda (s „Kopiraj”), poveznice `http(s)`. Bez tablica, bez slika. Svaki HTML u odgovorima prikazuje se kao tekst; slike `![](…)` ne učitavaju se, pa odgovor ne može izazvati zahtjeve prema trećim stranama (testirano s korisnim teretima: `<img onerror>`, `javascript:`, sirovi HTML, `<script>`, `<svg onload>`, `<iframe>`).
- Više razgovora u `localStorage`, naslov koji se može uređivati, brisanje; pretraga na bočnoj traci po naslovu i tekstu (neovisno o dijakritičkim znakovima i veličini slova).
- „⇩ MD” sprema trenutni razgovor kao Markdown datoteku (bez ključeva; ključ koji se pojavi u tekstu maskira se); ispis (Ctrl+P) daje samo trenutni razgovor, na bijeloj pozadini.
- Izvoz/uvoz u JSON (razgovori i agenti, **bez ključeva**), uz čišćenje uvezene datoteke.
- Popis modela može se uređivati i ponovno učitati iz API-ja pružatelja, vašim ključem.
- „Izbriši ključ” po pružatelju i „Izbriši sve lokalne podatke”.
- Vodič pri prvom korištenju: prazno stanje upućuje na nedostajući API ključ i gumbom otvara Postavke; upisani tekst ne gubi se ako ključ nedostaje.
- Izričite poruke o pogreškama za 401, 403, 404, 429 (s `Retry-After` ako ga pružatelj izlaže), 5xx, pogreške usred strujanja te mrežu/CORS/CSP (test).

## Korisnički vodič

1. Otvorite stranicu (ili lokalno `index.html`) i pritisnite **⚙ Postavke**.
2. Pročitajte upozorenje na vrhu, zatim zalijepite API ključ za željenog pružatelja (gumb „prikaži” otkriva ga). Koristite namjenski ključ s ograničenjem potrošnje.
3. Pritisnite **Testiraj vezu** (šalje minimalan zahtjev i prekida ga na prvom tekstualnom fragmentu).
4. Ako predloženi naziv modela više ne postoji, pritisnite **Ažuriraj popis modela** ili upišite naziv izravno u polje „Model”.
5. Zatvorite Postavke, pritisnite **+ Novi razgovor**, na gornjoj traci odaberite agenta, pružatelja i model te napišite poruku (Enter šalje, Shift+Enter novi redak).
6. **Stop** prekida odgovor koji je u tijeku.
7. **Izvoz** sprema razgovore i agente u JSON datoteku; **Uvoz** ih dodaje (ne zamjenjuje) iz datoteke. Uvozite samo datoteke kojima vjerujete: prompt uvezenog agenta utječe na odgovore modela.

## Privatnost i mreža

**Što ostaje u pregledniku**
- `localStorage`: razgovori, agenti, postavke i **API ključevi, u čistom tekstu (nešifrirani)**. Ako je `localStorage` blokiran ili pun (npr. privatni način rada), aplikacija radi u memoriji i upozorava vas da se ništa ne sprema.
- Ključeve može pročitati svatko tko ima pristup profilu preglednika, zlonamjerna proširenja ili eventualni XSS. Poduzete mjere: CSP (dolje), sav sadržaj u odgovorima je escapeiran, uvoz je očišćen. One ne uklanjaju rizik: ne koristite aplikaciju na javnim/zajedničkim računalima, koristite namjenske ključeve i opozovite ih u slučaju sumnje.
- Izvoz ne sadrži ključeve (provjereno; ako se spremljeni ključ ipak pojavi u tekstu razgovora, pri izvozu se maskira). Izvezeni razgovori mogu sadržavati sve što ste napisali.

**Što napušta preglednik i kamo** (samo kada pošaljete poruku, testirate vezu ili ažurirate popis modela)
- Anthropic: `https://api.anthropic.com/v1/messages` i `/v1/models`. Ključ ide u zaglavlju `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` i `/v1/models`. Zaglavlje `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` i `/v1beta/models`. Ključ ide u zaglavlju `x-goog-api-key` (ne u URL-u).
- Custom: vaš URL + `/v1/chat/completions` i `/v1/models`; ključ, ako ste ga postavili, ide kao Bearer na taj URL. `http://` prihvaća se samo za `localhost`/`127.0.0.1`.
- Sa svakom se porukom pružatelju šalju: ključ, sistemski prompt agenta i povijest razgovora (zadnjih 100 poruka, najviše ~300 000 znakova; ako je skraćena, aplikacija vas obavještava). Primjenjuju se pravila o podacima odabranog pružatelja.
- Nema drugih poslužitelja: nema telemetrije, nema CDN-a, nema vanjskog fonta ni skripte. Poveznice u odgovorima otvaraju se samo klikom (`noopener noreferrer`), a stranica traži `referrer: no-referrer`.

**Zaglavlje `anthropic-dangerous-direct-browser-access`**: Anthropicov API prema zadanim postavkama odbija CORS pozive iz preglednika, upravo zato što je ključ na web-stranici rizičan. Zaglavlje je vaša izričita potvrda da prihvaćate taj rizik. Aplikacija ga šalje jer inače ne može komunicirati s Anthropicom iz jedne HTML datoteke.

**Content-Security-Policy** (u `<meta>`): skripte su dopuštene samo na temelju sažetka (hasha) skripte stranice (nijedno umetanje `<script>` ne izvodi se); `connect-src` ograničen je na tri API-ja plus `localhost`/`127.0.0.1` (bilo koji port); bez vanjskih slika, fontova, iframeova ili obrazaca. Ugrađeni stilovi su dopušteni (`style-src 'unsafe-inline'`), jer aplikacija generira atribute `style`.

### 1.2.1 — 2026-10-22
- Naslov stranice i meta oznake opisa/Open Graph sada prate jezik sučelja.

### Vanjska prilagođena krajnja točka (OpenRouter, DeepSeek, Mistral itd.)

S isporučenim CSP-om prilagođena krajnja točka radi samo na `localhost`/`127.0.0.1`. Za vanjski poslužitelj CSP se mora ublažiti — a to slabi zaštitu ključeva (ubačena skripta mogla bi poslati ključeve tom poslužitelju, ako se skripta može izvesti; hash u `script-src` to sprječava, ali je obrana jednoslojna). Ako ipak želite:

1. Preuzmite `index.html` i otvorite ga u uređivaču.
2. U oznaku `<meta http-equiv="Content-Security-Policy" …>` dodajte svoj poslužitelj u `connect-src`, na primjer `https://openrouter.ai`.
3. **Ne mijenjajte ništa u bloku `<script>`**: hash u CSP-u više se ne bi podudarao i stranica se neće pokrenuti. Ako mijenjate skriptu, ponovno izračunajte SHA-256 hash i zamijenite ga u `script-src`.
4. Otvorite datoteku lokalno (ili objavite vlastitu kopiju).

Za Ollamu: pokrenite je s postavljenom varijablom `OLLAMA_ORIGINS` na izvor stranice (npr. `https://chiuta.github.io`), inače preglednik blokira odgovor (CORS). Sa stranice objavljene preko HTTPS-a preglednici dopuštaju `http://localhost` kao iznimku; adresa lokalne mreže `http://192.168.x.x` nije dopuštena.

## Šifriranje API ključeva lozinkom (od 2.1.0, neobavezno)

U ⚙ Postavkama postoji kartica „Zaštita lozinkom”. **Prema zadanim postavkama isključena**: ključevi ostaju u `localStorage` u čistom tekstu, kako je opisano gore.

- Kad je uključite, trenutno uneseni ključevi šifriraju se algoritmom **AES-256-GCM**, ključem izvedenim iz vaše lozinke pomoću **PBKDF2-SHA256, 600 000 iteracija i nasumične soli od 16 bajtova**, i pohranjuju kao jedna ovojnica u `nexus:aik-vault`. Postavke pohranjene u `nexus:settings` tada ne sadrže ključeve. Kopija u čistom tekstu zamjenjuje se tek nakon što je ovojnica uspješno pročitana natrag i dešifrirana (migracija bez gubitka). „Isključi zaštitu” vraća ključeve u uobičajene postavke nakon što potvrdite lozinku.
- Pri otvaranju aplikacija traži lozinku (dijalog možete odbaciti; ključevi ostaju nedostupni i mogu se otključati iz Postavki). Otključani ključevi žive samo u memoriji; „Zaključaj sada” ih odbacuje.
- **Iskrena ograničenja:** komponenta je mala i **nije je revidirala treća strana**; lozinka se ne može oporaviti (ako je zaboravite, ponovno unesite ključeve); ne štiti od zlonamjerne skripte ili proširenja koje se izvodi na stranici dok su ključevi otključani; kratku lozinku moguće je pogoditi izvan mreže. Tekst kartice postoji na rumunjskom i engleskom (ostali jezici vraćaju se na engleski).
- „Izbriši sve lokalne podatke” uklanja i trezor. Testovi: `node tests/keyvault-core.test.mjs` i `node tests/keyvault-ui.test.mjs`.
- Jezici: kartica i dijalozi dostupni su na svih 8 jezika sučelja (RO i EN pisani su ručno; FR/IT/ES/PT/DE/HU su **strojni prijevodi koje izvorni govornici nisu provjerili**). Test: `node tests/keyvault-i18n.test.mjs`. Upozorenje „pohranjeno u čistom tekstu” u Postavkama sada na svakom jeziku spominje i neobavezno šifriranje.

## Nexus fără frontiere nasuprot AI Liberu

Oba su klijenta za razgovor u jednoj datoteci i preklapaju se u dijelu „razgovor s vlastitim API ključem”; namjerno se drže odvojenima. **Nexus** je radni alat za ljude koji već imaju ključeve: agenti (persone), agentski tokovi, Anthropic / OpenAI / Google / „Custom”. **AI Liber** su otvorena vrata: besplatni modeli bez računa (Pollinations, DuckDuckGo, AI Horde), vodič kroz besplatne AI-je, kviz, ideje za promptove, WebLLM u pregledniku i više pružatelja (Groq, Mistral, OpenRouter, Perplexity...), ali bez agenata i tokova. Vidi također: https://chiuta.github.io/AI-Liber/

## Ograničenja i upozorenja

- Nazivi modela često se mijenjaju. Prijedlozi u aplikaciji (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) ručno su provjereni u službenoj dokumentaciji 8. listopada 2026. i mogu biti zastarjeli; ne jamčim njihovu dostupnost za vaš račun, niti cijene. Ako ste koristili stariju verziju, modeli spremljeni u Postavkama i u starim razgovorima možda više ne postoje: promijenite ih.
- Nisam testirao sa stvarnim API-jima (koristio sam samo simulirane odgovore). Mogu se pojaviti stvarne osobitosti pružatelja (CORS na pojedinim krajnjim točkama, parametri koje neki modeli odbijaju).
- Fiksno ograničenje od 4096 izlaznih tokena za Anthropic. Bez poziva alata, bez privitaka/slika, bez web-pretraživanja.
- Dugi razgovori: šalju se samo zadnje poruke (vidi gore); `localStorage` obično iznosi ~5 MB — kad se prekorači, dobivate upozorenje i razgovori se više ne spremaju: izvezite ih.
- Odgovor modela može biti pogrešan, izmišljen ili neprikladan; provjerite ga prije nego što se na njega oslonite. Tekst prikazane poveznice može se razlikovati od stvarne adrese (adresa se pojavljuje pri prelasku mišem, u `title`).
- Troškovi poziva su vaši; aplikacija ne ograničava potrošnju.
- Osobni projekt, nudi se „kakav jest”, bez jamstava.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Stranica se pokreće bez interneta, ali razgovor zahtijeva mrežu (ili lokalni model, npr. Ollamu na `localhost`).

## Povijest / Dnevnik promjena

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

- 1.2.3 — 2026-10-22: Dva upita window.confirm (brisanje razgovora, brisanje svih podataka) zamijenjena su dijalozima na stranici; naslovi u odgovorima modela više ne stvaraju dodatne h1/h2 na stranici; tekst ≥ 12 px i veće poveznice u podnožju na mobitelima.

- 1.2.2 — 2026-10-22: **ispravak**: primjer teksta u polju Base URL („ili”) sada prati odabrani jezik.
### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 12. listopada 2026.
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (ispod polja za poruku).

### 11.10.2026 (treće ažuriranje) — 11. listopada 2026.
- Ispravljeno: ako ste prvu poruku poslali bez API ključa (ili bez krajnje točke/modela), upisani tekst se gubio; sada ostaje u polju za unos, a obavijest to kaže.
- Prazno stanje prikazuje početni korak s gumbom „Otvori Postavke” sve dok nijedan pružatelj nema spremljen ključ (ili krajnju točku); nestaje čim ga dodate.

### 11.10.2026 (drugo ažuriranje) — 11. listopada 2026.
- Pretraga razgovora (naslov i tekst), izvoz trenutnog razgovora u Markdown i stil ispisa za razgovor.

### 11.10.2026 — 11. listopada 2026.
- Pristupačnost: jedan naslov h1 u glavnom području (onaj u bočnoj traci bio je skriven na mobitelima); axe provjera bez povreda na 1280 i 360 px.
- Prijedlozi modela ostaju oni provjereni 8. listopada 2026. (datum se pojavljuje u aplikaciji); nisu ponovno provjereni 11.10.2026. — provjerite popis u Postavkama ili pomoću „Ažuriraj popis modela”.

## Licenca

MIT — vidi datoteku LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Nexus fără frontiere je višepružateljski AI klijent za razgovor u jednoj datoteci, na rumunjskom jeziku: Anthropic, OpenAI, Google Gemini ili bilo koja krajnja točka kompatibilna s OpenAI-jem, pozivana izravno iz vašeg preglednika (SSE strujanje za Anthropic i kompatibilne s OpenAI-jem; Gemini ne šalje strujano). Nema poslužitelja i telemetrije, ali nije izvan mreže: poruke i povijest idu izravno odabranom pružatelju, a API ključevi pohranjeni su nešifrirani u localStorage. Stroga CSP ograničava veze na tri API-ja plus localhost; vanjske prilagođene krajnje točke zahtijevaju uređivanje CSP-a u lokalnoj kopiji (dokumentirano). Markdown prikazuje mali renderer s escapeiranjem (testiran protiv XSS tereta); izvoz ne sadrži ključeve. „Code” i „Cowork” su persone, a ne integracije. Testirano samo sa simuliranim odgovorima API-ja.
