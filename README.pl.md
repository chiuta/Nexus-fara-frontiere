# Nexus fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilny (2.2.0). Opcjonalne szyfrowanie kluczy API hasłem jest nowością i **nie zostało zaudytowane przez stronę trzecią**.

**Offline:** nie. Interfejs ładuje się offline po pierwszej wizycie, ale każda wiadomość wymaga połączenia sieciowego z wybranym dostawcą (lub z lokalnym punktem końcowym, takim jak Ollama).

Osobisty hub czatów z AI w jednym pliku HTML: rozmawiasz bezpośrednio z przeglądarki z Anthropic, OpenAI, Google lub z punktem końcowym zgodnym z OpenAI. **To nie jest aplikacja offline**, a Twoje klucze znajdują się w przeglądarce, domyślnie nieszyfrowane (opcjonalne szyfrowanie hasłem od wersji 2.2.0) — przeczytaj sekcję „Prywatność i sieć”.

**Aplikacja online:** https://chiuta.github.io/Nexus-fara-frontiere/

![Zrzut ekranu (rozmowa demonstracyjna)](screenshot.en.png)

## Czym jest

Klient czatu bez własnego serwera: strona nie ma backendu ani kont i nie wysyła telemetrii. Wpisujesz własne klucze API, a żądania trafiają prosto z Twojej przeglądarki do wybranego dostawcy. Bez sieci i bez klucza nie możesz rozmawiać z żadnym modelem.

## Funkcje

Zweryfikowane w kodzie oraz, tam gdzie jest napisane „test”, w przeglądarce bezgłowej (Chromium/Playwright) z **symulowanymi** odpowiedziami — nie wykonywałem prawdziwych wywołań do API dostawców.

- **Przepływy agentów (2.0):** w ⛓ Flows budujesz łańcuch kroków (instrukcja dla modelu, narzędzie lokalne, kontrola z ponowieniem/zatrzymaniem/ostrzeżeniem), uruchamiasz go lokalnie krok po kroku i otrzymujesz pełny dziennik (eksportowalny do .md). Limity: 12 kroków, 20 wywołań modelu, 3 ponowienia. Szablony JSON do udostępniania (bez kluczy). Kroki z instrukcją wysyłają tekst do dostawcy bieżącej rozmowy; narzędzia i kontrole pozostają w przeglądarce.
- Czterech dostawców: Anthropic (Messages API), OpenAI (Chat Completions), Google (Gemini `generateContent`) oraz „Custom” (dowolny punkt końcowy zgodny z OpenAI: Ollama, LM Studio, OpenRouter itd.).
- Strumieniowanie SSE dla Anthropic i dla OpenAI/zgodnych (test). **Google nie strumieniuje**: odpowiedź pojawia się w całości, na końcu.
- Przycisk „Stop” (anuluje żądanie; częściowy tekst zostaje, oznaczony jako „zatrzymano”) oraz automatyczne przerwanie po 5 minutach bez żadnej odpowiedzi.
- Agenci (persony): General, Code, Cowork, Research + Twoi własni agenci (nazwa, prompt systemowy, dostawca, model). **„Code” i „Cowork” to tylko persony**: prompty systemowe nałożone na publiczne modele w API, a nie integracje z produktami Codex czy Claude Cowork.
- Własny minimalny Markdown: nagłówki, listy, pogrubienie/kursywa, kod w linii i bloki kodu (z „Kopiuj”), linki `http(s)`. Bez tabel, bez obrazów. Każdy HTML w odpowiedziach jest wyświetlany jako tekst; obrazy `![](…)` nie ładują się, więc odpowiedź nie może wywołać żądań do osób trzecich (przetestowano z ładunkami: `<img onerror>`, `javascript:`, surowy HTML, `<script>`, `<svg onload>`, `<iframe>`).
- Wiele rozmów w `localStorage`, edytowalny tytuł, usuwanie; wyszukiwanie w panelu bocznym po tytule i tekście (bez rozróżniania znaków diakrytycznych i wielkości liter).
- „⇩ MD” zapisuje bieżącą rozmowę jako plik Markdown (bez kluczy; klucz występujący w tekście jest maskowany); drukowanie (Ctrl+P) daje tylko bieżącą rozmowę, na białym tle.
- Eksport/import JSON (rozmowy i agenci, **bez kluczy**), z sanityzacją importowanego pliku.
- Listę modeli można edytować i ponownie wczytać z API dostawcy, za pomocą Twojego klucza.
- „Usuń klucz” dla każdego dostawcy oraz „Usuń wszystkie dane lokalne”.
- Wskazówki przy pierwszym użyciu: pusty ekran wskazuje brakujący klucz API i otwiera Ustawienia z przycisku; wpisany tekst nie ginie, jeśli brakuje klucza.
- Jawne komunikaty o błędach dla 401, 403, 404, 429 (z `Retry-After`, jeśli dostawca go udostępnia), 5xx, błędów w środku strumienia oraz sieci/CORS/CSP (test).

## Instrukcja użytkownika

1. Otwórz stronę (lub lokalnie `index.html`) i naciśnij **⚙ Ustawienia**.
2. Przeczytaj ostrzeżenie u góry, następnie wklej klucz API wybranego dostawcy (przycisk „pokaż” go odsłania). Użyj dedykowanego klucza z limitem wydatków.
3. Naciśnij **Test połączenia** (wykonuje minimalne żądanie i przerywa je po pierwszym fragmencie tekstu).
4. Jeśli sugerowana nazwa modelu już nie istnieje, naciśnij **Aktualizuj listę modeli** lub wpisz nazwę bezpośrednio w polu „Model”.
5. Zamknij Ustawienia, naciśnij **+ Nowa rozmowa**, wybierz agenta, dostawcę i model na górnym pasku i napisz wiadomość (Enter wysyła, Shift+Enter — nowy wiersz).
6. **Stop** przerywa trwającą odpowiedź.
7. **Eksport** zapisuje rozmowy i agentów w pliku JSON; **Import** dodaje je (nie zastępuje) z pliku. Importuj tylko pliki, którym ufasz: prompt zaimportowanego agenta wpływa na odpowiedzi modelu.

## Prywatność i sieć

**Co zostaje w przeglądarce**
- `localStorage`: rozmowy, agenci, ustawienia oraz **klucze API, jawnym tekstem (nieszyfrowane)**. Jeśli `localStorage` jest zablokowany lub pełny (np. w trybie prywatnym), aplikacja działa w pamięci i ostrzega, że nic nie jest zapisywane.
- Klucze może odczytać każdy, kto ma dostęp do profilu przeglądarki, złośliwe rozszerzenia lub ewentualny XSS. Zastosowane środki: CSP (poniżej), cała zawartość odpowiedzi jest escapowana, import jest sanityzowany. Nie eliminują one ryzyka: nie używaj aplikacji na komputerach publicznych/współdzielonych, używaj dedykowanych kluczy i unieważnij je w razie wątpliwości.
- Eksport nie zawiera kluczy (zweryfikowano; jeśli zapisany klucz mimo to pojawia się w tekście rozmowy, jest maskowany przy eksporcie). Wyeksportowane rozmowy mogą zawierać wszystko, co napisałeś.

**Co opuszcza przeglądarkę i dokąd** (tylko gdy wysyłasz wiadomość, testujesz połączenie lub aktualizujesz listę modeli)
- Anthropic: `https://api.anthropic.com/v1/messages` i `/v1/models`. Klucz idzie w nagłówku `x-api-key`.
- OpenAI: `https://api.openai.com/v1/chat/completions` i `/v1/models`. Nagłówek `Authorization: Bearer …`.
- Google: `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` i `/v1beta/models`. Klucz idzie w nagłówku `x-goog-api-key` (nie w adresie URL).
- Custom: Twój adres URL + `/v1/chat/completions` i `/v1/models`; klucz, jeśli go ustawisz, idzie jako Bearer na ten adres. `http://` jest akceptowane tylko dla `localhost`/`127.0.0.1`.
- Z każdą wiadomością do dostawcy wysyłane są: klucz, prompt systemowy agenta i historia rozmowy (ostatnie 100 wiadomości, co najwyżej ~300 000 znaków; jeśli została obcięta, aplikacja Cię o tym informuje). Obowiązują zasady dotyczące danych wybranego dostawcy.
- Nie ma innych hostów: bez telemetrii, bez CDN, bez zewnętrznych czcionek ani skryptów. Linki w odpowiedziach otwierają się tylko po kliknięciu (`noopener noreferrer`), a strona żąda `referrer: no-referrer`.

**Nagłówek `anthropic-dangerous-direct-browser-access`**: API Anthropic domyślnie odrzuca wywołania CORS z przeglądarki, właśnie dlatego, że klucz na stronie internetowej jest ryzykowny. Nagłówek jest Twoim wyraźnym potwierdzeniem, że akceptujesz to ryzyko. Aplikacja go wysyła, ponieważ inaczej nie może komunikować się z Anthropic z jednego pliku HTML.

**Content-Security-Policy** (w `<meta>`): skrypty są dozwolone wyłącznie na podstawie skrótu skryptu strony (żadna wstrzyknięta `<script>` się nie wykona); `connect-src` jest ograniczone do trzech API oraz `localhost`/`127.0.0.1` (dowolny port); brak zewnętrznych obrazów, czcionek, ramek iframe i formularzy. Style w linii są dozwolone (`style-src 'unsafe-inline'`), ponieważ aplikacja generuje atrybuty `style`.

### 1.2.1 — 2026-10-22
- Tytuł strony oraz metaznaczniki opisu/Open Graph podążają teraz za językiem interfejsu.

### Zewnętrzny punkt końcowy Custom (OpenRouter, DeepSeek, Mistral itd.)

Przy dostarczonej CSP punkt końcowy Custom działa tylko na `localhost`/`127.0.0.1`. Dla hosta zewnętrznego CSP trzeba złagodzić — a to osłabia ochronę kluczy (wstrzyknięty skrypt mógłby wysłać klucze na ten host, o ile skrypt może się uruchomić; skrót w `script-src` temu zapobiega, ale obrona jest jednowarstwowa). Jeśli mimo to chcesz:

1. Pobierz `index.html` i otwórz go w edytorze.
2. W znaczniku `<meta http-equiv="Content-Security-Policy" …>` dodaj swój host do `connect-src`, na przykład `https://openrouter.ai`.
3. **Niczego nie modyfikuj w bloku `<script>`**: skrót w CSP przestałby się zgadzać i strona się nie uruchomi. Jeśli zmodyfikujesz skrypt, przelicz skrót SHA-256 i zastąp go w `script-src`.
4. Otwórz plik lokalnie (lub opublikuj własną kopię).

Dla Ollamy: uruchom ją ze zmienną `OLLAMA_ORIGINS` ustawioną na origin strony (np. `https://chiuta.github.io`), w przeciwnym razie przeglądarka zablokuje odpowiedź (CORS). Ze strony opublikowanej przez HTTPS przeglądarki dopuszczają `http://localhost` jako wyjątek; adres sieci lokalnej `http://192.168.x.x` — nie.

## Szyfrowanie kluczy API hasłem (od 2.1.0, opcjonalne)

W ⚙ Ustawieniach znajduje się karta „Ochrona hasłem”. **Domyślnie wyłączona**: klucze pozostają w `localStorage` jawnym tekstem, jak opisano powyżej.

- Po włączeniu aktualnie wpisane klucze są szyfrowane algorytmem **AES-256-GCM**, kluczem wyprowadzonym z Twojego hasła przez **PBKDF2-SHA256, 600 000 iteracji i losową 16-bajtową sól**, i zapisywane jako jedna koperta w `nexus:aik-vault`. Ustawienia przechowywane w `nexus:settings` nie zawierają wtedy kluczy. Kopia jawnym tekstem jest zastępowana dopiero po ponownym odczytaniu i pomyślnym odszyfrowaniu koperty (migracja bez strat). „Wyłącz ochronę” przywraca klucze do zwykłych ustawień po potwierdzeniu hasła.
- Przy otwarciu aplikacja prosi o hasło (możesz zamknąć okno; klucze pozostają niedostępne i można je odblokować w Ustawieniach). Odblokowane klucze żyją tylko w pamięci; „Zablokuj teraz” je usuwa.
- **Szczere ograniczenia:** komponent jest mały i **nie został zaudytowany przez stronę trzecią**; hasła nie da się odzyskać (jeśli je zapomnisz, wpisz klucze ponownie); nie chroni przed złośliwym skryptem lub rozszerzeniem działającym na stronie, gdy klucze są odblokowane; krótkie hasło można odgadnąć offline. Tekst karty istnieje po rumuńsku i angielsku (pozostałe języki wracają do angielskiego).
- „Usuń wszystkie dane lokalne” usuwa także skarbiec. Testy: `node tests/keyvault-core.test.mjs` i `node tests/keyvault-ui.test.mjs`.
- Języki: karta i okna dialogowe są dostępne we wszystkich 8 językach interfejsu (RO i EN napisane ręcznie; FR/IT/ES/PT/DE/HU to **tłumaczenia maszynowe, niezweryfikowane przez native speakerów**). Test: `node tests/keyvault-i18n.test.mjs`. Ostrzeżenie „przechowywane jawnym tekstem” w Ustawieniach wspomina teraz w każdym języku także o opcjonalnym szyfrowaniu.

## Nexus fără frontiere w porównaniu z AI Liber

Oba są jednoplikowymi frontendami czatu i pokrywają się w części „czat z własnym kluczem API”; celowo są utrzymywane osobno. **Nexus** to narzędzie robocze dla osób, które już mają klucze: agenci (persony), przepływy agentów, Anthropic / OpenAI / Google / „Custom”. **AI Liber** to otwarte drzwi: darmowe modele bez konta (Pollinations, DuckDuckGo, AI Horde), przewodnik po darmowych AI, quiz, pomysły na prompty, WebLLM w przeglądarce i więcej dostawców (Groq, Mistral, OpenRouter, Perplexity...), ale bez agentów i przepływów. Zobacz także: https://chiuta.github.io/AI-Liber/

## Ograniczenia i ostrzeżenia

- Nazwy modeli często się zmieniają. Sugestie w aplikacji (Anthropic: `claude-sonnet-5-5`, `claude-opus-5-5`, `claude-haiku-5-5`, `claude-fable-5-1`; OpenAI: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6-luna`; Google: `gemini-3.8-flash`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) zostały ręcznie sprawdzone w oficjalnej dokumentacji w dniu 2026-10-08 i mogą być nieaktualne; nie gwarantuję ich dostępności dla Twojego konta ani cen. Jeśli używałeś starszej wersji, modele zapisane w Ustawieniach i w starych rozmowach mogą już nie istnieć: zmień je.
- Nie testowałem z prawdziwymi API (użyłem tylko symulowanych odpowiedzi). Mogą się pojawić rzeczywiste osobliwości dostawców (CORS na niektórych punktach końcowych, parametry odrzucane przez niektóre modele).
- Stały limit 4096 tokenów wyjściowych dla Anthropic. Bez wywołań narzędzi, bez załączników/obrazów, bez wyszukiwania w sieci.
- Długie rozmowy: wysyłane są tylko ostatnie wiadomości (patrz wyżej); `localStorage` ma zwykle ~5 MB — po przekroczeniu dostajesz ostrzeżenie, a rozmowy przestają być zapisywane: wyeksportuj je.
- Odpowiedź modelu może być błędna, zmyślona lub niewłaściwa; sprawdź ją, zanim na niej polegasz. Tekst wyświetlanego linku może różnić się od rzeczywistego adresu (adres pojawia się po najechaniu, w `title`).
- Koszty wywołań ponosisz Ty; aplikacja nie ogranicza wydatków.
- Projekt osobisty, oferowany „tak jak jest”, bez gwarancji.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Strona uruchamia się bez internetu, ale czat wymaga sieci (lub lokalnego modelu, np. Ollama na `localhost`).

## Historia / Dziennik zmian

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

- 1.2.3 — 2026-10-22: Dwa okna window.confirm (usuwanie rozmowy, wymazanie wszystkich danych) zastąpiono oknami dialogowymi na stronie; nagłówki w odpowiedziach modelu nie tworzą już dodatkowych h1/h2 na stronie; tekst ≥ 12 px i większe linki w stopce na urządzeniach mobilnych.

- 1.2.2 — 2026-10-22: **poprawka**: przykładowy tekst w polu Base URL („or”) podąża teraz za wybranym językiem.
### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 1.0.0 — 12 października 2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pod polem wiadomości).

### 11.10.2026 (trzecia aktualizacja) — 11 października 2026
- Poprawiono: jeśli wysłałeś pierwszą wiadomość bez klucza API (lub bez punktu końcowego/modelu), wpisany tekst ginął; teraz zostaje w polu wprowadzania, a powiadomienie o tym informuje.
- Pusty ekran pokazuje krok startowy z przyciskiem „Otwórz Ustawienia”, dopóki żaden dostawca nie ma zapisanego klucza (lub punktu końcowego); znika, gdy go dodasz.

### 11.10.2026 (druga aktualizacja) — 11 października 2026
- Wyszukiwanie w rozmowach (tytuł i tekst), eksport bieżącej rozmowy do Markdown oraz styl wydruku rozmowy.

### 11.10.2026 — 11 października 2026
- Dostępność: jeden nagłówek h1 w głównym obszarze (ten z panelu bocznego był ukryty na urządzeniach mobilnych); kontrola axe bez naruszeń przy 1280 i 360 px.
- Sugestie modeli pozostają tymi zweryfikowanymi 2026-10-08 (data pojawia się w aplikacji); nie były ponownie weryfikowane 11.10.2026 — sprawdź listę w Ustawieniach lub przez „Aktualizuj listę modeli”.

## Licencja

MIT — zobacz plik LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Nexus fără frontiere to jednoplikowy, rumuńskojęzyczny klient czatu AI wielu dostawców: Anthropic, OpenAI, Google Gemini lub dowolny punkt końcowy zgodny z OpenAI, wywoływany bezpośrednio z przeglądarki (strumieniowanie SSE dla Anthropic i zgodnych z OpenAI; Gemini nie strumieniuje). Nie ma serwera ani telemetrii, ale nie działa offline: wiadomości i historia trafiają prosto do wybranego dostawcy, a klucze API są przechowywane nieszyfrowane w localStorage. Ścisła CSP ogranicza połączenia do trzech API oraz localhost; zewnętrzne punkty końcowe Custom wymagają edycji CSP w lokalnej kopii (udokumentowane). Markdown jest renderowany przez mały renderer z escapowaniem (przetestowany na ładunkach XSS); eksport nie zawiera kluczy. „Code” i „Cowork” to persony, a nie integracje. Testowane wyłącznie na symulowanych odpowiedziach API.
