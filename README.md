# new-circle.yo

> *Per aspera, ad astra* — an animated SVG visualization built with jQuery and vanilla JS.

A static front-end project that renders a generative dot/circle animation on an SVG canvas.

## Stack

- HTML5 / CSS3
- JavaScript (jQuery, custom SVG helpers)
- Sass/Compass (pre-compiled; `css/` already contains compiled output)
- nginx (served via Docker)

## Run with Docker

```bash
docker compose up --build
```

Then open [http://localhost:4612](http://localhost:4612).

To stop:

```bash
docker compose down
```

## Project structure

```
index.html          — entry point
css/                — compiled CSS (from sass/)
js/                 — JavaScript modules
img/                — static images / favicon
sass/               — Sass source files
nginx.conf          — nginx server config
Dockerfile          — image definition (nginx:alpine)
docker-compose.yml  — port 4612 → container :80
```

## Sass / Compass (optional, for CSS changes)

Install Compass and recompile:

```bash
gem install compass
compass watch
```
