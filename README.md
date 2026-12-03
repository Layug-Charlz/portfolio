# zlrahc. — portfolio

Personal multimedia portfolio of **Charlz Layug**: IT student and self-taught multimedia creative working in graphic design, photography, videography and motion graphics.

A single static page, no build step and no dependencies: plain HTML, CSS and JavaScript.

## Features

- **Black and red brand theme** built around the ㅊ logo, with a light/dark toggle (the toggle is the logo itself) that remembers your choice.
- **Floating 3D logo** in the About section: a stacked, extruded mark with heavy, underwater-like spring physics. Scrolling tips it, hovering barely stirs it, and clicking pokes the spot you hit.
- **Metallic click sound** synthesized live with the Web Audio API (no audio files). Clicking in quick succession plays a pentatonic melody.
- **Filterable work grid** with a full-screen viewer for images, videos, audio, YouTube/Vimeo embeds and multi-image galleries.
- **Experience timeline**, grouped skills, a scrolling skills ticker and a contact section.
- Responsive layout, keyboard support (Esc closes the viewer, arrow keys browse galleries) and reduced-motion support.

## Customize

All content lives in the `CONFIG` object at the top of [`index.html`](index.html). Edit it and you never need to touch the markup or styles:

| Field | What it controls |
|---|---|
| `brand`, `name`, `role`, `tagline` | Wordmark, hero heading and intro |
| `about`, `stats`, `skillGroups` | About section text, numbers and grouped skills |
| `projects` | Work grid; each has `title`, `category`, `type`, `src`, `thumb`, `desc` |
| `experience` | Timeline entries |
| `email`, `socials` | Contact section |
| `logoMark`, `logoBevel` | Flat mark (recolored in CSS) and beveled 3D mark |
| `signature`, `logoSound` | Footer Hangul signature, click sound on/off |

Project `type` is one of `image`, `video`, `audio`, `youtube` or `gallery`. For a gallery, `src` is a list of image paths. Put your own files in a `media/` folder and point `src`/`thumb` at them, e.g. `"media/christmas-special.mp4"`.

Brand colors and the hero gradient are CSS variables at the top of the `<style>` block (`--accent`, `--hero-glow`, …), with a separate set for light mode under `[data-theme=light]`.

## Run locally

Open `index.html` directly in a browser, or serve the folder so everything loads exactly as it will online:

```bash
python -m http.server 5173
```

Then visit <http://localhost:5173>.

## Deploy

Any static host works. For GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Structure

```
index.html      the whole site: content (CONFIG), styles and scripts
assets/         logos and favicon
```
