# Game Design Portfolio

A plain HTML/CSS/JS portfolio site. It needs no build step and works on GitHub Pages.

## Filling it in

| What | Where |
| --- | --- |
| Name, intro, about, skills, contact links, résumé | `js/site.js` |
| Projects (cards + case-study pages) | `js/projects.js` |
| Images, résumé PDF | `assets/` (e.g. `assets/images/<project-id>/cover.jpg`) |
| Colours, fonts, spacing | `css/style.css` (variables at the top) |

Each project in `js/projects.js` gets a card on the home page and a case-study page at `project.html?id=<id>`.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

1. Push this folder to a GitHub repo.
2. Go to **Settings → Pages**, set the source to **Deploy from a branch**, then pick `main` and `/ (root)`.
