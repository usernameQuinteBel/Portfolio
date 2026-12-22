# content.md

Inhoudsplan van het portfolio van Quinte Belmans: wat erop staat, voor wie en in welke volgorde. De teksten zelf staan in `src/site.html` en `src/content/site.json`.

## Brief

**Voor wie:** mensen die willen weten of ik iets voor hen kan bouwen of in hun team pas: bedrijven en opdrachtgevers, en docenten die mijn werk beoordelen.

**Belangrijkste taak:** in minder dan een minuut zien wat ik gemaakt heb, en me daarna een bericht sturen.

**Wat de site moet tonen:** dat ik zowel ontwerp als bouw, met echte, werkende projecten in plaats van screenshots alleen.

## Sitemap en volgorde

| # | Pagina | URL | Waarom op deze plek |
|---|---|---|---|
| 1 | Home | `/` | Eerste indruk: wie ik ben en meteen één werkend project op een laptop en gsm. |
| 2 | Projecten | `/projecten` | Het bewijs. De bezoeker komt voor het werk, dus dit staat direct na Home in het menu. |
| 3 | Over mij | `/over-mij` | Wie overtuigd is door het werk, wil weten wie erachter zit en wat ik leerde. |
| 4 | CV | `/cv` | Voor wie het formeel wil: één blad, te downloaden. |
| 5 | Contact | `/contact` | Het doel van de site. Ook bereikbaar vanuit de footer op elke pagina. |
| – | Projectpagina's | `/project/<naam>/` | Eén pagina per project met het verhaal, mijn rol, wat ik leerde en beelden. Bereikbaar via "Bekijk project"; onderaan een knop terug en een link naar het volgende project, zodat je nooit vastloopt. |

Aparte pagina's in plaats van een one-pager: elke pagina heeft één taak, en een bezoeker kan rechtstreeks naar `/projecten` of `/contact` gelinkt worden.

## Per sectie

### Home
| Sectie | Doel | Voor wie | Kernboodschap |
|---|---|---|---|
| Hero (naam, zin, foto) | Herkenning en eerste indruk | Iedereen | "Ik ontwerp en bouw websites, apps en games, van idee tot werkende versie." |
| Uitgelicht | Meteen echte projecten tonen | Bezoekers met weinig tijd | Een demo: het project sluit zoals in macOS, je ziet even het bureaublad en het volgende project opent. Boven de laptop staat "Bedien het scherm zelf". |
| Verborgen Mac (easter egg) | Tonen dat ik graag dingen uitprobeer en bouw | Nieuwsgierige bezoekers | Wie de rode knop vindt, krijgt een werkende computer met apps. Subtiele hint: de verkeerslichten lichten af en toe op. |

### Projecten
| Sectie | Doel | Voor wie | Kernboodschap |
|---|---|---|---|
| Laptop en gsm | Het gekozen project live tonen | Iedereen | Je ziet de echte site, niet alleen een afbeelding. |
| Projectenlijst | Alle projecten in één oogopslag | Iedereen | Per project: wat het is, voor wie, en wat ik deed. Volgorde: klantproject eerst, dan eigen werk, dan groepswerk. |

Projecten: AUTE (klant, website voor het bedrijf van mijn ouders), QuinteDev Radio (eigen project), Gym (eigen project, pc-app met 3D-lichaam, site op gym.quintedev.be), FridgeMate (groepsproject, proof of concept voor een start-up), London Bridge (groepsproject IoT, eigen projectpagina `/project/london-bridge/`).

### Over mij
| Sectie | Doel | Voor wie | Kernboodschap |
|---|---|---|---|
| Intro | Wie ik ben in twee zinnen | Iedereen | Ik doorloop graag het hele traject: concept, interface en logica. |
| Traject | Mijn ongewone weg tonen | Bedrijven, docenten | Van bouwwetenschappen en elektronica naar apps. |
| Wie ik ben | Korte tekst over mij (bouw naar IT, BMX, gym) | Docenten, bedrijven | Persoonlijk, geen opsomming. |
| Skills | Alles wat ik op school leerde, per onderwerp | Docenten, bedrijven | Uit alle vakken van jaar 1 tot 3. |
| Soft skills | Hoe ik werk | Bedrijven | Korte woorden, geen percentages. |

### CV
| Sectie | Doel | Voor wie | Kernboodschap |
|---|---|---|---|
| CV-blad | Alles op één A4 | Bedrijven | Opleiding, ervaring en talen. |
| In het kort | Snel scannen | Bedrijven | Feiten zonder zoeken. |
| Samen iets bouwen? | Naar contact leiden | Iedereen | Geen doodlopende pagina. |

### Contact
| Sectie | Doel | Voor wie | Kernboodschap |
|---|---|---|---|
| Formulier | Bericht sturen (belangrijkste taak) | Iedereen | Drie velden, duidelijke fout- en succesmeldingen. |
| Liever rechtstreeks? | Alternatief zonder formulier | Wie liever mailt | E-mail en GitHub. |
| Verder kijken | Geen doodlopende weg | Iedereen | Links naar Projecten, CV en GitHub. |

### Footer (elke pagina)
Zin "Mail me gerust." met e-mailadres, snelle links (GitHub, LinkedIn, e-mail) en een groot woordmerk.

## Wat nog ontbreekt

| Wat | Van wie | Tot dan |
|---|---|---|
| CV als PDF (`cv.pdf`) | Quinte | De knoppen tonen een melding dat de PDF later komt. |
| Teksten en foto's op de projectpagina's (gemarkeerd als "Nog aan te vullen" en "Foto volgt") | Quinte | Gele markering op de pagina; invullen in `src/content/site.json`. |
| Persoonlijke zin per project over een keuze of probleem | Quinte | Projectteksten blijven kort en feitelijk. |
| Jaartal van London Bridge | Quinte | "1ste jaar" |
| Gemini-sleutel op de server (`api/config.php`) | Quinte | De chat in de Mac toont een melding. |

## Bronnen

| Wat | Bron |
|---|---|
| Foto van Quinte, projectfoto's en screenshots | Eigen werk |
| Video London Bridge | YouTube-kanaal "viske" (groepsproject; nog bevestigen wie de video maakte) |
| Foto London Bridge | Eigen foto, groepsproject |
| Lettertypes Inter en Syne | Google Fonts, SIL Open Font License |
| Navigatielijn | Idee "Magic Line" van CSS-Tricks, zelf nagebouwd |
| Pijlknop en tooltip-links | Idee van Uiverse.io (arrow-slider, david-mohseni/brave-shrimp-86), aangepast aan de tokens |
| Footer met groot woordmerk | Patroon "Footer With Big Text" van Aceternity UI, zelf nagebouwd |
| Weer in de Mac | Open-Meteo API |
| Kaart in Safari | OpenStreetMap |
| Schaakregels en -engine | chess.js en stockfish.js (npm, via jsDelivr) |
| 3D in Blokwereld | three.js (npm, via jsDelivr) |
| Vloeiend scrollen | Lenis (npm, via jsDelivr) |
