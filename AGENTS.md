# AGENTS.md

Werkafspraken voor wie aan dit portfolio werkt: ik, of een AI-tool. Lees eerst `content.md` (wat waar staat en waarom) en `UNSLOP.md` (wat we níet doen).

## In het kort

- Statische site met vijf pagina's (Home, Projecten, Over mij, CV, Contact). De inhoud staat al in de HTML; JavaScript voegt alleen interactie toe.
- Onder Home zit een easter egg: een werkende Mac (vensters, apps, schaken, Blokwereld, AI-chat).
- Hosting: Combell (Apache + PHP). Er is geen buildstap op de server: je uploadt de gebouwde bestanden.

## Waar alles staat

| Pad | Wat |
|---|---|
| `src/site.html` | De pagina's (HTML) en de paginalogica. Bevat placeholders `{{...}}`. |
| `src/content/site.json` | Projecten, traject, tekst over mij, skills en soft skills. Hier pas je inhoud aan, niet in de HTML. |
| `src/css/tokens.css` | **Het design system.** Alle kleuren, lettertypes, maten, afstanden, hoeken, schaduwen en bewegingen. |
| `src/css/site.css` | Portfolio: basis, componenten, pagina's, formulier. |
| `src/css/mac.css` | Laptop, gsm en de verborgen Mac. |
| `src/css/chess.css`, `src/css/world.css` | De twee games in de Mac. |
| `src/parts/*.js` | `macos.js` (systeem en apps), `devices.js` (laptop, gsm, vensters), `chess.js`, `world.js`. |
| `src/build.py` | Bouwt `index.html` en kopieert `src/css` naar `css/`. |
| `api/chat.php` | Proxy voor de AI-chat. De Gemini-sleutel staat in `config.php` (nooit in git). |
| `api/contact.php` | Verstuurt het contactformulier per mail. Werkt met én zonder JavaScript. |
| `project/<slug>/` | **Gebouwd** uit `site.json` (`pagina`-veld) door `build.py`. Stijl in `src/css/project.css`. |
| `.htaccess` | Nette URL's (`/projecten`, ...), eigen `404.html`, `src/` en `.md` afgeschermd. |
| `index.html`, `css/` | **Gebouwd.** Nooit met de hand aanpassen. |

## Bouwen, testen, online zetten

```sh
python src/build.py
python -m http.server     # open http://localhost:8000
```

Voor je iets oplevert, controleer je:
1. 320 px, 390 px en 1440 px breed: geen horizontale scrollbalk.
2. Alles met Tab bereikbaar, met zichtbare focus. Enter opent, Escape sluit.
3. Zoeken naar `#`, `px` en `rem` in `src/css/site.css`, `mac.css`, `chess.css` en `world.css` geeft niets. Alleen `tokens.css` bevat waarden.
4. Zonder JavaScript staan alle pagina's onder elkaar en is de tekst leesbaar.
5. De console blijft leeg.

Online zetten op Combell: upload `index.html`, `404.html`, `.htaccess`, `css/`, `img/`, `project/`, `api/` (zonder `config.php` als die er al staat), `london-bridge/` (doorverwijzing) en `wereld/`. `src/` hoeft niet online.

## Design system gebruiken

- Gebruik altijd een token uit `tokens.css`. Bestaat het niet, voeg het daar toe met een naam die zegt **waarvoor** het dient (`--color-error`, `--size-control`), niet hoe het eruitziet (`--red`, `--48`).
- Portfoliotokens: `--color-*`, `--font-*`, `--font-size-*`, `--space-*`, `--size-*`, `--radius-*`, `--shadow-*`, `--move-*`, `--ease-*`.
- De Mac en de games hebben een eigen palet en maatschaal (`--mac-*`, `--chess-*`, `--bw-*`): ze bootsen macOS en een game na op een vast virtueel scherm van 1280 × 800. Gebruik die nooit in het portfolio, en portfoliotokens nooit in de Mac.
- Kleine pictogrammen en tekeningen in SVG binnen `src/parts/*.js` (app-iconen, schaakstukken) zijn illustraties en houden hun eigen kleuren. Alles wat stijl is (achtergrond, marge, lettergrootte) gaat via een token, ook in een `style`-attribuut in JavaScript.
- Breakpoints schrijf je in `em` in de media query zelf (custom properties werken daar niet). Gebruik de bestaande uit de kop van `site.css`.
- Kleur volgt 60 · 30 · 10: wit (`--color-bg`), inkt (`--color-text`), indigo (`--color-accent`) alleen voor wat klikbaar of actief is.
- Syne (`--font-display`) alleen voor paginatitels met klasse `.big`. Al de rest is Inter (`--font-body`).

## Componenten

| Component | Klasse | Wanneer |
|---|---|---|
| Hoofdactie | `.go` (pijl in cirkel) | Eén per scherm: "Bekijk project", "Verstuur bericht". |
| Knop | `.btn`, `.btn.pri` | Secundaire acties naast elkaar (CV downloaden / openen). |
| Tekstlink | `.ul` | Links in lopende tekst en de footer. |
| Projectrij | `.item` in `#projList` | Gegenereerd uit `site.json`. |
| Formulierveld | `label > input` + `.err` | Elk veld heeft een `.err` met id en `aria-describedby`. |
| Melding | `.note`, `.note.ok`, `.note.bad` | Status na een actie, met `role="status"`. |

Elke nieuwe component krijgt in `site.css` alle statussen: hover, focus-visible, disabled en, als het een veld is, `[aria-invalid=true]`. Klikzones zijn minstens `--size-target`.

## Schrijfstijl

- Nederlands (Vlaams), ik-vorm, je-vorm naar de bezoeker. Eén idee per zin.
- Knopteksten beginnen met een werkwoord: "Bekijk project", "Verstuur bericht", "Download PDF".
- Foutmeldingen zeggen wat er mis is én hoe je het oplost: "Dit e-mailadres klopt niet. Voorbeeld: jij@voorbeeld.be".
- Geen uitroeptekens behalve in een bevestiging ("Bedankt!"). Geen emoji's, geen superlatieven ("passionate", "naadloos").
- Alles is echt: geen verzonnen projecten, cijfers of reviews. Ontbreekt iets, zet het in `content.md` onder "Wat nog ontbreekt".
- Projectteksten: wat het is, voor wie, wat ik deed. Maximaal drie zinnen.

## Nieuwe inhoud toevoegen

- **Project:** voeg het toe in `src/content/site.json` (met `slug` en een `pagina`-blok; schrijf `TODO:` voor wat nog ontbreekt, dat wordt geel gemarkeerd), zet een thumbnail in `img/projecten/<id>.jpg` (640 × 400), een kleur `--color-project-<id>` in `tokens.css` en een icoon in `IC` in `devices.js`. Het project moet een werkende link hebben.
- **Pagina:** een `<section class="page" data-page="...">` in `site.html`, de naam in `PAGES` en `PATHS`, een regel in `.htaccess`, en een rij in de sitemap van `content.md`.

## Techniek die je moet kennen

- Routing: History API (`go()`, `PATHS`). Interne links hebben `data-p`. Lokaal valt het terug op `#pagina`.
- Demo op Home: `startDemo`/`stopDemo` in `bindMac` sluiten het project (`.win.closing`), tonen het bureaublad en openen het volgende. Stopt bij elke aanraking van het scherm, bij 'minder beweging' en als de laptop niet in beeld is.
- De Mac: vensterbeheer `W` in `devices.js`; apps registreren zich in `MAC.WIN`, `MAC.BIND` en `MAC.SIZES` in `macos.js`. Het scherm `.scr` heeft `data-lenis-prevent`.
- Projectsites draaien in iframes. Een nieuw domein moet toegelaten worden in die sites zelf (AUTE: `site.js`, radio: embed-script).
- Firebase Realtime Database (europe-west1): `chess/players`, `chess/games`, `chess/queue/{lobby,inv,ans}`, `bw/{players,edits,time}`. Nieuwe paden werken pas als de regels ze toelaten.

## Niet doen

- `index.html` of `css/` met de hand aanpassen.
- Sleutels in code, chat of git. `api/config.php` staat in `.gitignore`.
- De stage of BelCoo vermelden op de site.
- Pill-tags, labels boven titels, emoji's, gradient-titels of andere patronen uit `UNSLOP.md`.
- De avatar in de Mac vervangen: die blijft "QB".
