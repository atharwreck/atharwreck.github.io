# atharwreck.github.io

Atharva Patil's portfolio, a static site served by GitHub Pages at https://atharwreck.github.io

- Pages are plain HTML files (`index.html`, `about.html`, `work/*.html`), with one stylesheet each in `css/`.
- Images, videos and fonts are in `images/`, `videos/` and `fonts/`.
- The interactive parts (home slider, hover labels, flipbooks, photo viewer, run game, song player) are in `src/`. After changing them, run `npm install` and `npm run build`, which writes `js/`.

## Assets come from a CDN

GitHub Pages is slow or stalls on some networks, so pages load `css/`, `js/`, `fonts/`, `images/` and `videos/` from jsDelivr, which mirrors this repository. The addresses name one commit, so a changed asset does not show until the pages are pointed at the new commit:

1. Commit the changed assets.
2. Run `npm run pin` and commit the pages.
3. Push both commits together.

If the CDN fails, pages load the same files from this site.
