# PlayPatch Kids

A small, kid-safe browser games site for ages 5–9. Pure HTML, CSS and JavaScript – no build step, no frameworks, no dependencies.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home page with the four game cards |
| `memory.html` + `js/memory.js` | Animal Memory Match |
| `coloring.html` + `js/coloring.js` | Color & Draw Studio |
| `math.html` + `js/math.js` | Quick Math Rocket |
| `spelling.html` + `js/spelling.js` | Word & Spelling Pop |
| `about.html` | About the site |
| `parents.html` | Parents' guide |
| `privacy.html` | Privacy policy |
| `css/style.css` | All shared styles |

## Preview it locally

Open `index.html` directly in a browser, or run a tiny server from this folder:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000

## It's online

The site is deployed with GitHub Pages from the `Badarado1998/playpatch-kids` repo:

- Live: https://badarado1998.github.io/playpatch-kids/
- Every push to `main` updates the live site in a minute or two.

When you buy a domain (e.g. `playpatchkids.com`), add it under Settings → Pages → Custom domain in the GitHub repo and follow the DNS instructions. If the address changes, update the `canonical` links, the `og:url` tags, `robots.txt` and `sitemap.xml` to the new URL.

## Before you publish

- [ ] Replace the placeholder contact email `hello@playpatchkids.com` (in `about.html`, `parents.html`, `privacy.html` and this README) with an address you actually own.
- [ ] Pick your real site name and update the brand in the header/footer of every page (search for "PlayPatch").
- [ ] Update the copyright year in the footer if needed.
- [ ] Read the privacy policy and make sure it still matches what the site really does.

## Adding ads later (kid-safe)

1. Get real traffic and original content first – ad networks reject thin or copied sites.
2. Apply to Google AdSense (or a child-focused network such as Playwire or SuperAwesome).
3. On a children's site you must serve **child-directed / non-personalized ads**. In AdSense that means:
   - Tag the site as child-directed (AdSense "Manage sites" settings).
   - Do not enable personalized ads, remarketing or interest-based categories.
   - Keep ad slots away from game buttons so kids don't click by accident.
4. Add the ad script to the page `<head>` and paste ad units into the layout – keep at most 1–2 per page.
5. Update `privacy.html` to name the ad provider before ads go live.

## Notes

- All games are original and made from scratch with emoji and SVG – no copyrighted assets.
- The Fredoka font is self-hosted in `css/fonts/`, so the site makes no third-party requests.
- `og-image.png` is the social preview picture and `apple-touch-icon.png` the home-screen icon; regenerate them if you rename the site.
- The site stores nothing on the user's device and has no accounts.
