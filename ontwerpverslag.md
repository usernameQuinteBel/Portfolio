# Ontwerpverslag portfolio Quinte Belmans

Live site: https://quintedev.be
Code: https://github.com/usernameQuinteBel/Portfolio
Figma (skills-varianten): https://www.figma.com/design/7cTHHlUBqcwi1PlUNZXe9l/Portfolio-%E2%80%93-skills-varianten

![Home op desktop](verslag/img/eind-home.jpg)

## 1. Voor wie is mijn site en wat moet die bezoeker kunnen doen?

Mijn site is voor mensen die willen weten of ik iets voor hen kan bouwen of in hun team pas. Dat zijn bedrijven en opdrachtgevers en ook docenten die mijn werk bekijken.

De belangrijkste taak is simpel. Een bezoeker moet in minder dan een minuut zien wat ik gemaakt heb en me daarna een bericht kunnen sturen. Daarom staat er op Home meteen een echt project op een laptop en een gsm. Het contactformulier zit één klik verder en het mailadres staat onderaan elke pagina.

Ik wou ook tonen dat ik zowel ontwerp als bouw. Daarom zie je bij de projecten de echte werkende sites en niet alleen een plaatje.

| Home: uitgelicht project | Projecten | Gsm |
|---|---|---|
| ![Uitgelicht project op Home](verslag/img/eind-uitgelicht.jpg) | ![Projectenpagina](verslag/img/eind-projecten.jpg) | ![Home op gsm](verslag/img/eind-gsm-home.jpg) |

## 2. Welke richtingen verkende ik en waarom koos ik deze?

### Moodboard

Ik begon met een moodboard. Ik keek vooral naar de portfolio's van Dennis Snellenberg en Grégory Lallé. Die zijn rustig en strak met veel wit en grote letters. Een "gaming room"-look vond ik kinderachtig. Flashy animaties zoals op sommige developer-portfolio's wou ik ook niet.

Ik testte vier kleurpaletten in een 60-30-10-verdeling: bosgroen, nachtblauw, leisteen-indigo en taupe. Ik koos indigo. Het is rustig en zakelijk en het past bij "alles over computers" zonder dat het op een game lijkt. Voor de letters koos ik Syne voor de grote titels en Inter voor al de rest. Zo heb ik maar twee lettertypes.

![Kleurpaletten](verslag/img/moodboard-kleuren.jpg)
![Stijl: computer en gsm, glass-look, typografie](verslag/img/moodboard-stijl.jpg)

Ik verzamelde ook componenten en animaties die ik mooi vond. Bijvoorbeeld een lijn onder links die van links naar rechts loopt, zacht scrollen en een afbeelding die verschijnt als je over een project gaat.

![Componenten en layouts](verslag/img/moodboard-componenten.jpg)
![Animaties](verslag/img/moodboard-animaties.jpg)

### Vijf richtingen voor de site

Daarna maakte ik testversies van de homepagina.

![Vijf richtingen](verslag/img/richtingen.jpg)

- **A:** veel kaartjes met info in een blauw blok. Te druk en het leek op een dashboard. Er stond ook info in die er niet hoorde, zoals mijn stageperiode.
- **B:** een grote zin in het midden met een felgroene knop. Dit zag er te gewoon uit, zoals een sjabloon.
- **C:** een printplaat op de achtergrond voor het computerthema. Dat werd snel te veel en paste niet bij de rustige stijl die ik wou.
- **D:** een grote slogan in Syne. Mooi maar je weet niet meteen wie ik ben.
- **E:** mijn naam groot in Syne met mijn foto ernaast, op een witte achtergrond. Deze heb ik gekozen. Je ziet meteen wie ik ben en het is rustig. Het lijkt het meest op de portfolio's die ik goed vond.

Ik koos ook voor aparte pagina's in plaats van één lange pagina. Zo heeft elke pagina één taak en kan ik iemand rechtstreeks naar mijn projecten of contact sturen.

## 3. Welke keuzes maakte ik zelf?

### Skills

De skills toonde ik eerst in kaarten met bolletjes. Dat vond ik te saai. Ik liet AI 16 varianten maken in Figma, van een index en een periodiek systeem tot een terminal en een sterrenhemel.

![16 varianten in Figma](verslag/img/skills-figma-overzicht.jpg)

Alleen 09 (kennisgraaf) en 10 (bento) vond ik goed.

![Kennisgraaf en bento](verslag/img/skills-figma-9-10.jpg)

Daarna wou ik de kennisgraaf specialer maken. AI maakte een 3D-brein en een 3D-netwerk dat je kan ronddraaien. Toen ik het zag vond ik het niet professioneel. Het leek meer op een game dan op een portfolio. Het was ook moeilijk te lezen als je het draaide.

![3D-brein en 3D-netwerk](verslag/img/skills-3d.jpg)

Toen koos ik voor grote rijen per onderwerp, zoals bij Snellenberg en Lallé. AI zette er eerst een screenshot van mijn projecten bij die je muis volgt. Ook stonden er onderaan twee rijen skills die voorbij schoven, en de skills klapten pas open als je erover ging. Dat heb ik er allemaal uitgehaald. Ik wou mijn skills niet koppelen aan mijn projecten en ik wou ze allemaal tonen en niet verstoppen. Nu staat het onderwerp groot links en de skills rechts. Als je over een rij gaat, licht die op.

![Skills voor en na](verslag/img/skills-voor-na.jpg)

### Traject op gsm

Mijn traject scrolt op desktop zijwaarts. Op gsm was dat niet handig. Je zag maar één kaart en je moest veel scrollen. Ik koos ervoor om het op gsm onder elkaar te zetten, met een lijn links die mee kleurt.

![Traject op gsm voor en na](verslag/img/traject-gsm-voor-na.jpg)

### Geen hamburgermenu

Ik twijfelde of ik een hamburgermenu op gsm moest doen. Ik heb het niet gedaan. Ik heb maar vijf korte menu-items en die passen op één rij, ook op een scherm van 320 px. Met een hamburger zie je niet meteen wat er op de site staat.

### Geen AI-slop

AI zette vaak kleine labels boven titels, pill-knopjes en veel kleuren. Ik schreef daarvoor mijn eigen regels in `UNSLOP.md`: geen labels boven titels, geen pills, maximaal twee lettertypes en één accentkleur alleen voor wat klikbaar is. Die regels staan ook in `AGENTS.md`, zodat AI ze volgt.

## 4. Wat liep er mis en hoe loste ik het op?

### Titels te breed op gsm

Lange projecttitels zoals "FridgeMate" liepen buiten het scherm op gsm. Ik maakte de titel op gsm kleiner en alleen op een groot scherm groter. Daarna testte ik de site op 15 breedtes.

![Titel op gsm voor en na](verslag/img/titel-gsm-voor-na.jpg)

### Menu op twee rijen

Op een kleine gsm van 320 px viel "Contact" naar een tweede rij. Ik verdeelde de menu-items over de volledige breedte. De knoppen blijven 44 px hoog zodat je ze goed kan aantikken.

![Menu op 320 px voor en na](verslag/img/nav-320-voor-na.jpg)

### Contactformulier

Op mijn eigen hosting kwam de afzender van de mails verkeerd door. Er stond iets als "localhost8796" in plaats van mijn domein. Ik zette een vaste afzender op quintedev.be en testte het opnieuw. Het formulier toont nu duidelijk wat er fout is en wanneer je bericht verstuurd is.

![Foutmelding en bevestiging](verslag/img/contact-statussen.jpg)

### Oude opmaak na uploaden

Nadat ik de nieuwe versie op Combell zette, zag ik de skills nog in de oude stijl. Mijn browser gebruikte nog het oude CSS-bestand. Nu staat er achter elk CSS-bestand een versienummer, dus de browser laadt na een update altijd de nieuwe versie.

### Test met een gebruiker

> **Nog in te vullen:** laat een of twee mensen je belangrijkste taak doen ("Zoek een project en stuur me een bericht") en kijk zonder te helpen. Schrijf hier wat je zag en wat je daarna aanpaste.

## Tools en modellen

- **Claude Opus (Anthropic), in de Claude-app:** code schrijven en aanpassen, testversies en prototypes maken, de site testen en screenshots nemen. Ook de skills-varianten in Figma zette ik via Claude.
- **Claude-artifacts (Design):** moodboard en de eerste testversies.
- **Figma:** de 16 skills-varianten, zodat ik ze naast elkaar kon vergelijken.
- **Gemini Flash (Google):** de AI-chat op de verborgen Mac op mijn site. De sleutel staat op de server en niet in de code.
- **Playwright en axe-core:** testen op verschillende schermbreedtes en controleren op toegankelijkheid.
- **GitHub en Combell:** de code staat op GitHub en de site staat live op Combell.
