# Portfolio site

Plain HTML, CSS and a little vanilla JS. No framework, no build step. Open
`index.html` in a browser and it works.

## What is in here

```
index.html              home: hero, work, video, about, contact
work/lead-capture.html  case study for the first project
style.css               all styling, one file, top to bottom
app.js                  pointer tilt + click-to-load video. Optional: the page reads fine without it
assets/fonts/           Space Grotesk and JetBrains Mono (woff2, self-hosted, latin subset)
assets/img/             webp images used by the pages
```

## Put it online (about 10 minutes, free)

**Cloudflare Pages**

1. Make a repo, e.g. `portfolio`, and push this folder to it.
2. Cloudflare dashboard → Workers &amp; Pages → Create → Pages → Connect to Git.
3. Pick the repo. Framework preset: **None**. Build command: leave empty.
   Output directory: `/`.
4. Deploy. You get `<project>.pages.dev` on the spot.
5. Custom domain: Pages → Custom domains → add the one you bought, then point
   the DNS record it shows you at Cloudflare.

**GitHub Pages** works too: repo → Settings → Pages → Source: `main`, folder `/root`.

## Editing it

- **Text**: everything is in `index.html` and `work/lead-capture.html`. Search for
  the words you want to change.
- **Email**: `mr.mohamedkhalaf023@gmail.com` appears twice in `index.html`, once in the
  contact button and once as the address below it. Change both together.
- **A second project**: copy the whole `<article class="project">` block in
  `index.html`, then change the title, the sentence, the three facts and the links.
  For its image, drop a screenshot into `assets/img/` and point `src` at it. The
  GitHub social card is a separate file (1280x640) for the repo settings.
- **Colours**: the block at the top of `style.css` under `:root` is the dark theme,
  `html[data-theme="light"]` right under it is the light one. `--teal` and `--red`
  are the only accents; `--red` appears once, on "draft, not sent".
- **Video**: the `data-video="..."` attribute holds the YouTube ID. Change it for
  another video. Nothing loads from YouTube until the play button is clicked.

## Light and dark

The switch is the sun/moon button at the right of the nav.

- On a first visit it follows the phone or laptop setting.
- Once you press it, your choice is saved in `localStorage` and wins from then on.
- The theme is set by a small inline script in the `<head>` of both pages, before the
  stylesheet paints, so the page never flashes the wrong one.
- The light theme is its own palette (`html[data-theme="light"]` in `style.css`), not
  an inversion. Teal goes darker for text so it stays readable on white.

## Why it is built this way

The 3D is CSS `perspective` + `rotateX/rotateY` on the hero card, moved by the
mouse. No WebGL, no three.js. It costs nothing to load and it stops on touch
screens and on narrow windows, where it would only get in the way.

Total page weight is around 150 KB including both fonts and the images.