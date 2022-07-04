---
title: "Schrecklinger Steinarbeiten | Startseite"
layout: layouts/home.njk
cards:
  - {
      title: "Treppen",
      img: "img/cards/card-img-1.jpg",
      list: '<ul class="c-list"><li>Vernähung von Rissen</li><li>Reparaturen an Zement (Promptzement)</li><li>Kalkmörtel (Historisch)</li><li>Atmungsaktive Putze auf Kalkbasis</li></ul>',
    }
  - {
      title: "Restauration",
      img: "img/cards/card-img-2.jpg",
      list: '<ul class="c-list"><li>Item 2.1</li><li>Item 2.2</li></ul>',
    }
  - {
      title: "Fassaden",
      img: "img/cards/card-img-3.jpg",
      list: '<ul class="c-list"><li>Item 2.1</li><li>Item 2.2</li></ul>',
    }
  - {
      title: "Bildhauerarbeit",
      img: "img/cards/card-img-4.jpg",
      list: '<ul class="c-list"><li>Item 2.1</li><li>Item 2.2</li></ul>',
    }
  - {
      title: "Analyse",
      img: "img/cards/card-img-5.jpg",
      list: '<ul class="c-list"><li>Item 2.1</li><li>Item 2.2</li></ul>',
    }
  - {
      title: "Instandhaltung",
      img: "img/cards/card-img-6.jpg",
      list: '<ul class="c-list"><li>Item 2.1</li><li>Item 2.2</li></ul>',
    }
---

# H1

## H2

### H3

#### H4

##### H5

###### H6

Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, [Das ist ein Link](https://duckduckgo.com). At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr.

At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.

<button class="c-button">Custom Button Conponent</button>

  <div>
    <span class="text-change">Good design</span><br/>
    <span class="change">is<br/>as little design<br/>as possible</span><br/>
    <span x-data="{message:'🤖 Hello World 🤓'}" x-text="message"></span>
  </div>
  <h3>Dropdown</h3>
  <div x-data="{ open: false }">
    <button @click="open = true">Öffne Dropdown</button>
    <ul x-show="open" @click.away="open = false">
        Dropdown Inhalt
    </ul>
</div>
