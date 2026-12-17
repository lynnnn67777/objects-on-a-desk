# Objects on a Desk

An interactive web project for a final project on Native representation. Five ordinary objects sit on a desk. Each one claims to represent Native people. Visitors click each object, read what it hides, and watch it disappear into a blank note with a few hard phrases. After all five are gone, the project moves to a second page with three Native artists who write their own stories.

## How to open it

No build step and no internet connection are needed.

1. Open `index.html` in any modern browser (Chrome, Safari, Firefox, Edge), or
2. From this folder run `python3 -m http.server 8000` and visit `http://localhost:8000`.

Works on desktop and phone. Keyboard: Tab to an object, then Enter or Space.

## What is in this folder

```
objects-on-a-desk/
├── index.html                 the two pages and the statement dialog
├── assets/
│   ├── styles.css             all layout, type, hover frame, blank states
│   ├── data.js                all final copy in one place (window.PROJECT_DATA)
│   ├── script.js              click logic, progress, page change, dialog
│   └── img/
│       ├── tv.png             CRT TV + DVD player + Pocahontas DVD case
│       ├── costume.png        cheap packaged children's Halloween costume
│       ├── flask.png          Navajo-print souvenir flask
│       ├── panty.png          Navajo hipster panties
│       └── bible.png          worn Holy Bible
├── copy-deck.md               every line of copy in one document
├── artist-statement.md        artist and research statement (406 words)
└── README.md                  this file
```

A Word version of the statement sits one level up at `Objects_on_a_Desk_Artist_Statement.docx`.

## The interaction

**Page 1 — Objects on a Desk**

- Title: "Objects on a Desk". Subtitle: "Some things here claim to represent Native people. They do not."
- Five photorealistic cutout objects with transparent backgrounds sit on a warm wood desk, seen from slightly above. They are spread out loosely, with different angles and no overlap. A photorealistic pencil lies in the bottom-right corner as a desk prop.
- Hover (or focus) shows an orange outline frame around the object and floats a prompt inside the frame: *Look closer / What is this made of / Where did this come from / Whose name is this*.
- Click opens a closable note box at the top of the page, above the desk. It never overlaps the objects because it sits in the page flow. It holds the object's explanation (one paragraph, under 150 words) and its phrases. Close it with the × button or Escape.
- At the same time the object is replaced by a solid colour square of one shared size, with that object's phrases printed on top.
- A progress row tracks 0 to 5 examined. When all five objects are examined, the page shows a short overlay ("All five objects are gone.") and moves to page 2 by itself.
- "Reset desk" puts everything back.

**Page 2 — Native stories**

- Title: "Native stories should be written by Native people." It uses the same type size as "Objects on a Desk" on page 1. Subtitle: "Many people are doing this work. Here are three of them."
- Three artist cards, each linking to the artist's official website:
  - Cannupa Hanska Luger, <https://cannupahanska.com> (Mirror Shield Project, Every One)
  - Jamie Okuma, <https://jokuma.com> (beadwork, Native modernity)
  - Wendy Red Star, <https://wendyredstar.com> (Apsáalooke, archives and maps)
- A button opens the artist and research statement in a dialog. "Start over" returns to the desk.

## Editing copy

All words live in `assets/data.js` inside `window.PROJECT_DATA`. Change a string there and reload. `copy-deck.md` mirrors the same text for submission or review.

## Notes on the images

- The five objects and the desk pencil are transparent PNG cutouts made for this project and stored in `assets/img/`. They carry soft CSS drop shadows so each object sits on the desk surface.
- The three artist card headers are original abstract motifs made for the project. They are not reproductions of the artists' work.
- Artist names, nations, projects, and websites follow the information agreed in the project conversation. Open each link once before presenting to confirm it loads.

## Course connections in the statement

- "What counts as literature" list (books, oral stories, film, beadwork, ceremonial regalia, memory, land, ceremony)
- "Citing your grandma as a primary source"
- Haudenosaunee guest speaker: women held custodianship of the land, work assigned by ability, cooperation over competition
- *America's First Nations* and the filming of violence after Native consultants left
- Residential schools and the use of the Bible as a tool of erasure
- Survivance and Cannupa Hanska Luger's Mirror Shield Project

## Copy rules used throughout

- No references to a class.
- No em dashes and no semicolons.
- Short sentences, each with a clear subject.
- Each object explanation is one paragraph. Word counts: 144, 156, 99, 99, 137. Item 2 includes the added passage on regalia and the "We're a Culture, Not a Costume" campaign.
- Statement is 406 words.
