# AGENTS.md

## Project overview

Static front-end animation project — *Per aspera, ad astra*.  
Renders a generative SVG dot/circle animation using jQuery and custom JS modules.  
No build step required; CSS is pre-compiled from Sass. Served via nginx in Docker.

## Running locally

```bash
docker compose up --build
# open http://localhost:4612
```

## Key files

| File | Purpose |
|------|---------|
| `index.html` | Entry point — loads CSS and JS |
| `js/main.js` | Bootstrap: sets dimensions, calls generators |
| `js/gen_color.js` | Color palette generation |
| `js/get_obj_plot.js` | Dot/object placement logic |
| `js/function.js` | Utility functions |
| `js/svg.js` / `js/svgp.js` | SVG drawing helpers |
| `js/global_var.js` | Shared state / global variables |
| `css/style.css` | Compiled stylesheet |
| `sass/style.scss` | Sass source (compile with Compass) |
| `nginx.conf` | nginx server configuration |
| `Dockerfile` | nginx:alpine image |
| `docker-compose.yml` | Compose config — maps host 4612 → container 80 |

## Guidelines for agents

- **No backend** — this is a pure static site; do not introduce a server-side runtime.
- **Do not modify compiled CSS** (`css/`) directly; edit `sass/style.scss` and recompile.
- **Docker port** is `4612`. Do not change it without updating `docker-compose.yml` and this file.
- **JS globals** are set in `js/global_var.js`; animation parameters (`cols`, `rows`, `gotime`, `width`, `height`) live there.
- When adding new JS files, register them in `index.html` before `js/main.js`.
- Keep nginx security headers in `nginx.conf` — do not remove them.
