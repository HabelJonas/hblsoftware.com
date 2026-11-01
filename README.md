# hblsoftware.com

Company website of HBL Software, served by GitHub Pages from `main` at https://hblsoftware.com.
Plain HTML with one shared stylesheet (`assets/site.css`) and a tiny script (`assets/site.js`); no build step.

| Path | Page |
| --- | --- |
| `/` | Company start page (apps, principles, about, contact) |
| `/ourli/` | Ourli product page (English, with a German summary at `#de`) |
| `/ourli/help/` | Help (linked from Settings in the app) |
| `/ourli/privacy/` | Privacy policy (linked from the app and Play Console) |
| `/ourli/terms/` | Terms of use (linked from the app) |
| `/ourli/delete-account/` | Account deletion instructions (Play Console data deletion URL) |

Pages that the app links to must keep their paths (and the `#en` / `#de` anchors).

## Structure

```
assets/
├── site.css            Design tokens (light + dark), layout, components
├── site.js             Mobile menu and scroll reveal (no cookies, no storage)
├── fonts/manrope.woff2 Manrope, self-hosted (SIL OFL 1.1) so no visitor data goes to a font CDN
└── img/
    ├── favicon.svg, apple-touch-icon.png, og-hbl.png   HBL Software mark and social preview
    └── ourli/          App icon, phone mockups (from the Play Store screenshots), social preview
404.html                Uses absolute paths, because GitHub Pages serves it for any missing URL
robots.txt, sitemap.xml, favicon.ico
```

The site header and footer are repeated in every page; when you change a link there, change it in all
HTML files. The website uses no cookies, analytics or third-party requests, which the Ourli privacy
policy (section 14) relies on. Keep it that way.

## Ourli on Google Play

While Ourli is not yet public, the pages show a "Coming soon to Google Play" badge and a "Notify me"
email link. Once the listing is live, replace the badge in `index.html` and `ourli/index.html` with the
"Get it on Google Play" link that sits in an HTML comment right below it.

## Preview locally

```
python -m http.server 8080
```

Then open http://localhost:8080/. Opening the files directly from disk works too, but directory links
like `ourli/` then show a folder listing instead of the page.
