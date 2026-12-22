# Portfolio Quinte Belmans

Persoonlijke portfolio met een MacBook-easter-egg (macOS-bureaublad) en de **Blokwereld**: een survival-blokkenwereld waar bezoekers samen kunnen spelen.

## Mappen
Zie `AGENTS.md` voor de volledige structuur. Kort:
- `src/` — bron: `site.html`, `content/site.json`, `css/` (met `tokens.css`), `parts/*.js`, `build.py`
- `index.html`, `css/` — gebouwd, dit zet je online
- `api/` — PHP voor de chat (`chat.php`) en het contactformulier (`contact.php`)
- `content.md` — inhoudsplan, `AGENTS.md` — werkafspraken, `UNSLOP.md` — ontwerpregels

## Bouwen en online zetten (Combell)
```
python src/build.py
```
Upload daarna via FTP naar je webroot: `index.html`, `404.html`, `.htaccess`, `css/`, `img/`, `api/`, `london-bridge/`, `wereld/` (en `cv.pdf` als je die hebt). `src/` hoeft niet online.

## Blokwereld
- WASD lopen, spatie springen, W dubbel tikken (of Ctrl) sprinten, Shift sluipen
- Linkermuis ingedrukt: mijnen / slaan, rechtermuis: plaatsen / eten / werkbank / oven / kist / bed
- Armor: rechtermuis met een armorstuk in je hand, of Shift-klik in de inventory. Bed: kijk in een richting en plaats (2 blokken)
- E inventory, 1–9 of scroll kiezen, Q item laten vallen, F3 coördinaten en biome, Esc pauzemenu (skin en naam)
- E: inventory (2×2 craften), werkbank: 3×3, oven: smelten (erts, zand, keien), 1–9 of scroll: kiezen, Q: weggooien, Esc: pauze
- Survival: levens, honger (eet appels uit bladeren), valschade, verdrinken, cactus; dag/nacht (10 min), slapen in een bed zet je spawnpunt
- Oneindige wereld: vlaktes, bossen (eik + berk), woestijn, sneeuw, bergen, grotten, kolen/ijzer/goud/diamant
- Recepten: stam → 4 planken · 2 planken → 4 stokken · 2×2 planken → werkbank · kool + stok → 4 fakkels · 8 keien → oven · 3 bladeren + 3 planken → bed · tools: houweel, bijl, schep, zwaard in hout/steen/ijzer/diamant

## Multiplayer aanzetten (Firebase)
1. Maak op https://console.firebase.google.com een project (bv. `blokwereld`).
2. **Build → Authentication → Get started → Anonymous** aanzetten.
3. **Build → Realtime Database → Create database** (regio Europa), start in *locked mode*.
4. Plak bij **Rules** deze regels en publiceer:
```json
{
  "rules": {
    "bw": {
      "players": {
        "$uid": {
          ".read": "auth != null",
          ".write": "auth != null && auth.uid === $uid",
          ".validate": "newData.hasChildren(['n','x','y','z']) || !newData.exists()"
        },
        ".read": "auth != null"
      },
      "edits": {
        ".read": "auth != null",
        "$chunk": {
          "$block": {
            ".write": "auth != null",
            ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() < 64"
          }
        }
      },
      "time": {
        ".read": "auth != null",
        ".write": "auth != null",
        ".validate": "newData.isNumber()"
      }
    }
  }
}
```
5. **Projectinstellingen → Jouw apps → Web-app toevoegen**, kopieer `firebaseConfig` naar `src/parts/firebase-config.js` (`window.BW_FIREBASE = { ... }`).
6. `python src/build.py` en opnieuw online zetten. Rechtsboven in het spel staat dan “Online · N spelers”.


## Paardensprong (schaken)

App in het scherm (dock: paard-icoon). Vier modi: tegen een bot (Stockfish via een Web Worker, 5 niveaus), met een vriend (uitnodigingslink `#schaak=ID`), online via een wachtrij, en op hetzelfde apparaat (werkt offline).

- Regels: chess.js. Online zetten worden in een Firebase-transactie opnieuw nagespeeld en gecontroleerd, zodat dubbele of gelijktijdige zetten de partij niet beschadigen.
- Klok online: berekend uit de servertijd van Firebase, dus voor beide spelers gelijk.
- Profiel en rating: anoniem account per browser; rating (Elo) alleen voor wachtrijpartijen.
- Beperking: er draait geen eigen server. De databaseregels bepalen wie mag schrijven (alleen de twee spelers), maar controleren de schaakregels niet; dat doen de browsers van beide spelers.

Extra databaseregels (onder `rules`, naast `bw`):

```json
"chess": {
  "games": { "$g": { ".read": "auth != null", ".write": "auth != null && (!data.exists() || data.child('w/uid').val() === auth.uid || data.child('b/uid').val() === auth.uid || (data.child('status').val() === 'waiting' && ((!data.child('w').exists() && newData.child('w/uid').val() === auth.uid) || (!data.child('b').exists() && newData.child('b/uid').val() === auth.uid))))" } },
  "queue": { ".read": "auth != null", "$tc": { "$uid": { ".write": "auth != null" } } },
  "players": { "$uid": { ".read": "auth != null", ".write": "auth != null && auth.uid === $uid" } }
}
```



## Chat (Gemini)

De Chat-app praat met `api/chat.php` op je eigen server. De sleutel blijft dus op de server en komt nooit in de browser.

1. Maak een sleutel in Google AI Studio en beperk die tot de Gemini API.
2. Kopieer `api/config.example.php` naar `config.php` en vul je sleutel in. Zet dat bestand liefst **buiten** je webroot, in een map `qb-private/` naast je webroot (`chat.php` zoekt daar eerst). Anders mag het naast `chat.php`: `.htaccess` blokkeert het.
3. `config.php` staat in `.gitignore` en gaat nooit in git.

Limieten: 30 berichten per uur per bezoeker (op de server), gesprekken worden niet opgeslagen.
