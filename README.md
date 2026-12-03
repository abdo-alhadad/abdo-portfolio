# Abdo Alrahman Mohamed portfolio

Open `index.html` in any browser (keep the `assets` folder next to it). No build step, no internet needed.

Files: `index.html` (content), `style.css` (design), `script.js` (menu + demo form), `assets/` (photos).

## What to change
- Text: all in `index.html`.
- CV button: drop your PDF at `assets/cv.pdf` (same name) and the "Download CV" buttons work.
- Project links: replace `href="#"` on each "View project".
- Photos: replace `assets/portrait.jpg` and `assets/photo-full.jpg`, keep the names.
- Colours, fonts, shadows: the `:root` block at the top of `style.css`.
- The contact form is demo-only. Set `action` and `method="post"` (e.g. Formspree) and remove the submit handler in `script.js`.

## Project videos and certificates
Project videos: assets/projects/<slug>.mp4 (optional poster assets/projects/<slug>.jpg). Slugs are the data-media attributes on each project card in index.html.
The 21 certificate images live in assets/certs/ (full size) with -thumb.jpg versions shown on the cards; assets/cert-hcia-ai.jpg is the Huawei certificate.
