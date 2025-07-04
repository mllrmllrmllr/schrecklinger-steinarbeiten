# Schrecklinger Steinarbeiten

HTML/CSS/JS Templates für Schrecklinger Steinarbeiten.
(Eleventy, Tailwind 3)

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
- Daten für Teaser aus `projects` collection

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
title: Aldgate Pump
displayOrder: 100
cat:
  - "Restauration"
  - "Instandhaltung"
gallery:
  - path: 1.jpg
    alt: Aldgate Pump vor der Restauration     
  - path: 2.jpg
    alt: Historische Aufnahme der Aldgate Pump 
    caption: Caption Aldgate Pump vor der Restauration 
  - path: 3.jpg
    alt: Historische Aufnahme der Aldgate Pump 
    caption: Caption Aldgate Pump vor der Restauration 
  - path: 4.jpg
    alt: Restauration Aldgate Pump'
    caption: Caption Aldgate Pump vor der Restauration 
  - path: 5.jpg
    alt: Restauration Aldgate Pump
  - path: 6.jpg
    alt: Restauration Aldgate Pump
  - path: 7.jpg
    alt: Restaurierte Aldgate Pump
  - path: 8.jpg
    alt: Restaurierte Aldgate Pump 
---

Reinigung und Festigung einer Mauer in Sandstein. Neuaufbau und Verfugung besonders gefaerderter Areale.

```

## SEO

### Sitemap
…

### Strukturierte Daten
JSON-LD Format  
Schema.org Typen:
* WebSite: Für normale Seiten (Homepage, Impressum, etc.)
* Article: Für Projektseiten mit Bildern und Datum

### desription und tags
`desription` aus Frontmatter oder wird automatisiert erstellt.  
…

## `image` Shortcode
### Set `loading` and `fetchpriority`
_Use optinoal `loading` and `fetchpriority` tags_
* `{% image "src/path.jpg", "Alt text" %}` will output `<img ... loading="lazy" ...>`
* `{% image "src/assets/img/hero/2.jpg", "Terrazzotreppe", "eager", "high" %}` will output `<img ... loading="eager" fetchpriority="high" ...>`