# Schrecklinger Steinarbeiten

HTML/CSS/JS Templates für Schrecklinger Steinarbeiten.
(Eleventy, Tailwind 3, AlpineJS 3)

## Getting started

Node Version v16.14.0

- Clone the repo
- Install the node packages with npm or yarn
- start the dev script, `npm run dev`
- Build for production by running `npm run build` and then deploying things from the `dist` directory

## Notes

- Use the The Line Break Opportunity element (`<wbr>`) or the soft hyphen character entity (`&shy;`) for long titles in projects (i.e. `title: Sandstein<wbr>mauerwerk`, `title: Sandstein&shy;mauerwerk`).

### Projekte Landing

- Template: `projekte-landing.njk`
- Teaser aus `macros/projekt-teaser.njk`
- Daten für Teaserr aus `projects` collection

### Projekt

Alle Inhalte für ein Projekt im Projekt Folder

- Teaser für Projekte Landing: `teaser.js` (219px \* 219px)
- Benötigte Bilder (außer dem Teaser) werden als responsive Images aus dem `img/` Folder generiert
- TODO: Mindestgröße: 3200px Breite

### Angaben für Projekt

- Lightbox: width: 1600px
- Listing: width: 480px
- Teaser: 438px x 438px

### Vorlage für Projekt

```
---
title: Sandstein&shy;mauerwerk
displayOrder: 100
cat:
  - "Restauration"
  - "Instandhaltung"
gallery:
  - img: sandsteinmauerwerk-1.jpg
    caption: "One Lorem ipsum dolor"
  - img: sandsteinmauerwerk-3.jpg
    caption: "Three Lorem ipsum dolor"
  - img: sandsteinmauerwerk-4.jpg
    caption: "Four Lorem ipsum dolor"
  - img: sandsteinmauerwerk-6.jpg
    caption: "Six Lorem ipsum dolor"
  - img: sandsteinmauerwerk-7.jpg
    caption: "Six Lorem ipsum dolor"
  - img: sandsteinmauerwerk-7.jpg
    caption: "Six Lorem ipsum dolor"
---

Reinigung und Festigung einer Mauer in Sandstein. Neuaufbau und Verfugung besonders gefaerderter Areale.

```