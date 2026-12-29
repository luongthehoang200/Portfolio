# Hoang Luong · Portfolio

**Live:** https://luongthehoang200.github.io/Portfolio/

UC Berkeley CS + Applied Math, expected May 2028, looking for Summer 2027 software engineering internships.

Visitors pick a track and the page rebuilds around it. Each track has its own link:

| Track | Link |
| --- | --- |
| Software Engineering (backend, iOS, web) | [?track=swe](https://luongthehoang200.github.io/Portfolio/?track=swe) |
| AI & Data | [?track=ai](https://luongthehoang200.github.io/Portfolio/?track=ai) |
| Quant Finance | [?track=quant](https://luongthehoang200.github.io/Portfolio/?track=quant) |

## How it's built

Plain HTML, CSS and JavaScript, with no framework and no build step. It's hosted on GitHub Pages.

- `content.js`: all the copy (tracks, experience, skills, projects). Edit this file to update the site.
- `script.js`: renders each track and runs the intro, where coloured "agent" cursors draw every
  `[data-layer]` element on load, on scroll, and whenever the track changes.
- `styles.css`: the design system (dark navy, chrome name text, terminal-style cards).
- `images/portrait.png`: optional cut-out portrait for the hero. A terminal card shows instead if it's missing.

## Run locally

```bash
npm install
npm run dev   # http://localhost:8000
```
