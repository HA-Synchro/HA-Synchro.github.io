# DATA.md — values used in this build

hours: 10 / week
timezone: Asia/Karachi (PKT, UTC+5)
city: Pakistan (no city given — edit in index.html, presskit.html, footer)
email: shahbazawan7458@gmail.com
whatsapp: not set (no number given — do not invent one)
domain: ha-synchro.github.io
prices: puzzle 60 · ui 50 · save 80 · steam 100 · bug 20
tone: calm, honest, no hype words

## Values to edit when you have the real ones
- `hours` → index.html hero pill: "OPEN FOR PART-TIME WORK · 10 HRS / WEEK"
- `city` → index.html About: "Godot developer from Pakistan (PKT, UTC+5)" and footer "Godot developer · Pakistan"
- `prices` → index.html Services cards: "From $60 / task", "From $50 / screen", "From $80 / task", "From $100 / demo", "From $20 / hour"
- WhatsApp / Telegram → add to the contact block if you want chat contact

## Assets
- assets/img/phonophobia-poster.jpg — YouTube thumbnail of the official trailer, 1280×720 (hero poster behind the trailer play button)
- assets/img/work-phonophobia.jpg — Steam screenshot, 600×338 (featured card, press kit)
- assets/img/og-image.jpg — Steam key art capsule, 460×215 (share image)
- assets/img/proj-lucid-loops.png — itch.io cover
- assets/img/proj-rage-goal.png — itch.io cover
- assets/img/proj-sus-exe.png — itch.io cover
- assets/img/proj-call-of-the-void.svg — placeholder art (no cover art found on GitHub for this repo)


## Hero trailer
- YouTube video id: 1MOVxcZJ-2A ("Phonophobia — Official Demo Gameplay Teaser | Demo Oct 31", Moon In the Halves Studios)
- Loaded only on click, as a youtube-nocookie.com iframe. Poster stays until the click, so the page has no YouTube scripts on load.
- To change the trailer, edit the `data-src` and `href` on `.media-play` in `index.html`.

## Before you publish
- Replace `og-image.jpg` with a 1200×630 crop of the Phonophobia key art if you can (some sites show a small share card with 460×215).
- Convert screenshots to WebP (Squoosh) if you want to follow the blueprint speed target exactly.
- Optional: paste your GoatCounter script in `index.html` before `</head>` (a comment marks the spot).
