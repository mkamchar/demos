# Airpark Construction website (draft)

A fast, mobile-first static site for Airpark Construction Inc. (Summerville, SC). No build step,
no framework: plain HTML, CSS and a little JavaScript. It deploys as-is on GitHub Pages or any
static host.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home page: hero, trust strip, services, site work specialty ("We own the iron"), project gallery with lightbox, how it works, team, Google review band, FAQ, quote form |
| `bathroom-remodel.html` | Bathroom remodel project page (Rochester, NY), before and after. Dave confirmed the details: about two weeks, all done by Airpark. |
| `attic-room.html` | Attic turned into a bedroom and playroom (Rochester, NY). The latest photos show it ready for paint; swap in finished photos when Dave sends them. |
| `tree-work.html` | Tree removal and trimming (Eutawville, SC). |
| `neighbor.html` | Landing page for the "We're Working On Your Street" door hanger program. Point future door hanger and yard sign QR codes at `/neighbor` so scans can be counted. It is set to `noindex` so it stays out of search results. |

Every page is set to `noindex` while this is a demo. At launch, delete the robots line in the head of each page except `neighbor.html`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit
http://localhost:8000.

## Deploy on GitHub Pages

1. Create a repository (for example `airpark-website`) and upload everything in this folder,
   keeping the folder structure.
2. In the repository, go to **Settings > Pages**, choose **Deploy from a branch**, branch `main`,
   folder `/ (root)`, and save. The site appears at `https://<account>.github.io/airpark-website/`.
   GitHub Pages is free for public repositories; a private repository needs a paid GitHub plan.
3. To use airparkconst.com: in **Settings > Pages > Custom domain**, enter `airparkconst.com`
   (GitHub adds a `CNAME` file). Then, at the domain's DNS provider, point the apex domain at
   GitHub Pages' A records and `www` at `<account>.github.io` as a CNAME, as listed in
   GitHub's "Managing a custom domain for your GitHub Pages site" guide. Turn on **Enforce HTTPS**
   once the certificate is issued. Do this only when Airpark is ready to retire the current site.

## The quote form

The form opens the visitor's email app with their details filled in, addressed to
contact@airparkconst.com. To receive submissions directly instead:

- The current site runs on LeadConnector (HighLevel). If Airpark uses its CRM for leads, embed
  the HighLevel form in place of `#quote-form` so leads keep landing in the CRM.
- Or use a form service such as Formspree: set the form's `action` to the service URL,
  `method="POST"`, and remove the submit handler in `assets/js/main.js`.

## Copy to confirm with Airpark before launch

Everything on the site comes from the current airparkconst.com or from Airpark's marketing team,
except these lines, which are draft marketing copy:

- "Land clearing for new builds, additions and commercial pads" and the other site work bullets
- The four "How it works" steps (the 40% deposit figure is from the current site)
- No license number is shown. Add one if Airpark wants it displayed.

Settled: "over 60 years" is the combined experience of the founders and staff, and Airpark is
based in South Carolina and serves clients nationwide.

## Assets

- Photos, team headshots and logos are Airpark's own, taken from the current website and
  resized for the web (`assets/img`).
- Fonts are Barlow Condensed and Inter (SIL Open Font License), self-hosted in `assets/fonts`,
  so the site makes no calls to Google Fonts.
