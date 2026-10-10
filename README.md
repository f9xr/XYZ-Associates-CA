# XYZ & Associates — CA / ICAI-Compliance Website Template

> **DEMO ONLY — NOT A REAL CA FIRM.**
> This is a sample Chartered Accountant / ICAI-compliance website template created by the
> **[F9XR Team](https://f9xr.org/)** purely for **showcase and demonstration** purposes.
> "XYZ & Associates" is a fictitious firm. Nothing here is an advertisement, solicitation,
> or offer of professional services. See [DISCLAIMER](#disclaimer).

A static, dependency-light website template tailored to the presentation norms expected of
Chartered Accountant (CA), Company Secretary (CS) and Cost Accountant (CMA) practices in
India. Built with plain HTML, CSS and vanilla JavaScript — no build step, no framework.

Live demo: <https://f9xr.org/XYZ-Associates-CA/>

---

## Disclaimer

- This template is a **demonstration**, not a real firm. The firm name, address, phone
  number, team members and credentials are **placeholders**.
- It is intended to illustrate an informational, non-soliciting layout that respects the
  general spirit of the ICAI guidelines on professional websites (no client solicitation,
  no fees mentioned, no comparative/superlative claims, informational content only).
- It is **not legal or professional advice**. Verify all statutory dates, provisions and
  content against the latest ICAI / MCA / Income Tax / GST guidance before any real use.
- Provided "as is", without warranty of any kind.

---

## Features

- Responsive layout with an accessible mobile navigation (hamburger + ARIA + `<noscript>` fallback).
- Reusable header/footer across all pages.
- Homepage: hero, due-date reminder, services (with a collapsible list), team carousel,
  news, blogs, FAQ accordion and contact form.
- Pages: About, Services, Due Dates, Contact, Disclaimer, Privacy, Terms, HTML Sitemap and 404.
- SEO: unique titles/descriptions, canonical URLs, Open Graph + Twitter cards, a 1200×630
  social image, `robots.txt`, `sitemap.xml`, `site.webmanifest` and JSON-LD structured data
  (`AccountingService`, `WebSite`, `WebPage`, `FAQPage`, `BreadcrumbList`).
- Accessibility: skip link, focus styles, `aria-*` attributes, `prefers-reduced-motion` support.
- Contact form is static-friendly — it validates client-side and opens the visitor's
  mail client (no backend required).

---

## Project Structure

```
.
├── index.html                  # Homepage (site entry point)
├── 404.html                    # Custom not-found page (GitHub Pages)
├── site.webmanifest            # Web app manifest
├── robots.txt                  # Crawler directives + sitemap reference
├── sitemap.xml                 # XML sitemap for search engines
├── humans.txt                  # Credits / site information
├── LICENSE                     # Licence for the template
├── README.md                   # This file
├── pages/
│   ├── about.html
│   ├── services.html
│   ├── due-dates.html
│   ├── contact.html
│   ├── disclaimer.html
│   ├── privacy.html
│   ├── terms.html
│   └── sitemap.html            # Human-readable (HTML) sitemap
├── assets/
│   ├── css/style.css           # All styles (single stylesheet)
│   ├── js/script.js            # Nav, FAQ, services toggle, form, carousel, animations
│   └── img/
│       ├── CA_logo.png
│       ├── og-image.png        # 1200×630 social share image
│       ├── favicon-32.png
│       ├── apple-touch-icon.png
│       └── <team-member>.jpg
├── docs/                       # Reference notes (ICAI norms, website guidelines)
└── .well-known/
    └── security.txt
```

> `index.html` and `404.html` intentionally stay at the repository root — GitHub Pages
> looks for them there. All other pages live under `pages/`.

---

## Local Preview

Because the site is fully static, just open `index.html` in a browser, or serve it locally:

```powershell
# from the project root
python -m http.server 8000
# then visit http://localhost:8000/
```

---

## Customisation

1. **Firm identity** — search & replace `XYZ & Associates`, the address
   (`XYZ Tower, Financial District`), phone (`+91-9876543210`) and email
   (`hello@f9xr.org`) across the HTML files, `site.webmanifest`, and `assets/js/script.js`.
2. **Brand colours** — edit the CSS custom properties (`:root`) at the top of
   `assets/css/style.css`.
3. **Team** — replace the images in `assets/img/` and update the team section in
   `index.html` and `pages/about.html`.
4. **Services & due dates** — update `index.html`, `pages/services.html` and
   `pages/due-dates.html`.
5. **Social share image** — replace `assets/img/og-image.png` (keep it 1200×630).
6. **Domain** — update the absolute URLs (canonical/Open Graph/JSON-LD) and `robots.txt`
   and `sitemap.xml` to match your own domain.

---

## Deployment (GitHub Pages)

This repository is configured as a **project page**. To publish:

1. Push the repository to GitHub.
2. Go to **Settings → Pages** and select the branch/folder to serve (e.g. `main` / root).
3. If you use a custom domain on your **user site** (`<user>.github.io`), this project is
   served at `https://<domain>/<repo>/` — set the custom domain on the user-site repo,
   **not** here (do not add a `CNAME` file to a project repo unless you intend to serve it
   at the domain root).

The included `robots.txt` and `sitemap.xml` already point at
`https://f9xr.org/XYZ-Associates-CA/`.

---

## Licence

See [LICENSE](LICENSE).

---

Crafted with care by the **[F9XR Team](https://f9xr.org/)** — building websites for CA, CS
and CMA practices. Want one for your firm?
[Get in touch](https://f9xr.org/pages/contact.html).
