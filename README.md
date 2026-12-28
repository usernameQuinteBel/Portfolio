# Portfolio Quinte Belmans

Mijn portfolio voor het vak UI/UX. Live op **[quintedev.be](https://quintedev.be)**.

## Indienen

| Wat | Waar |
|---|---|
| Live site | https://quintedev.be |
| Ontwerpverslag | [`ontwerpverslag.pdf`](ontwerpverslag.pdf) |
| Inhoudsplan | [`content.md`](content.md) |
| Werkafspraken | [`AGENTS.md`](AGENTS.md) en [`UNSLOP.md`](UNSLOP.md) |
| Ontwerp van de site (Figma) | https://www.figma.com/design/nCeGbBJxAsv5kdXFsRTh2T |
| Design system en componenten (Figma) | https://www.figma.com/design/nSkAbFsP5E44UKXTVg93TN |
| Skills-varianten (Figma) | https://www.figma.com/design/7cTHHlUBqcwi1PlUNZXe9l |

## Opbouw

- `src/` is de bron: pagina's (`site.html`), inhoud (`content/site.json`) en het design system (`css/tokens.css`).
- `python src/build.py` bouwt daaruit `index.html`, `css/` en de projectpagina's in `project/`.
- `api/` bevat het contactformulier en de AI-chat (PHP). De sleutel voor de chat staat op de server, niet in deze repo.

## Online zetten

De site draait op Combell. Upload alles behalve `src/` en de `.md`-bestanden naar `www`. Meer uitleg staat in [`AGENTS.md`](AGENTS.md).
