# laubrac.cat

Static site for [L'Aubrac](https://laubrac.cat/), migrated from a Webflow export so it can be deployed directly on Vercel.

## Languages and pages

Catalan is the default language at the site root. Spanish, English, and French live in language folders.

| Language | Folder | Pages |
| --- | --- | --- |
| Catalan | `/` | `/`, `/el-projecte`, `/qui-i-om-som`, `/instantanies`, `/contactans` |
| Spanish | `/es/` | `/es/inicio`, `/es/proyecto`, `/es/quien-somos`, `/es/instantaneas`, `/es/contacta-nos` |
| English | `/en/` | `/en/homepage`, `/en/project`, `/en/about-us`, `/en/snapshots`, `/en/contact-us` |
| French | `/fr/` | `/fr/debut`, `/fr/le-projet`, `/fr/qui-sommes-nous`, `/fr/instantanes`, `/fr/contactez-nous` |

Shared assets:

- `css/` — Webflow stylesheets
- `js/` — Webflow runtime and the contact-form helper
- `images/` — photos, logos, and icons

## Contact forms

The four contact pages (`contactans`, `es/contacta-nos`, `en/contact-us`, `fr/contactez-nous`) no longer post to Webflow. `js/contact-form.js` validates the fields and opens a prefilled `mailto:info@laubrac.cat` with the visitor's name, company, email, and message. A localized confirmation also shows `info@laubrac.cat` and `+34 608 407 579`.

To switch later to Formspree or a Vercel serverless endpoint, replace the submit handler in `js/contact-form.js` and keep the same field IDs.

## Vercel deployment

This repository is a static site. In Vercel:

1. Import the GitHub repository.
2. Leave the framework preset as **Other**.
3. Leave the build command empty and set the output directory to the repository root.
4. Deploy.

`vercel.json` enables clean URLs (`/el-projecte` instead of `/el-projecte.html`) and permanent redirects:

- `/es` → `/es/inicio`
- `/en` → `/en/homepage`
- `/fr` → `/fr/debut`

`robots.txt` and `sitemap.xml` list the 20 canonical pages on `https://laubrac.cat/`.

## Local preview

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/`. Clean URLs and the language redirects are applied by Vercel; a plain static server still serves the `.html` files.
