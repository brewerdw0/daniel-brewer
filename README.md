# Website draft: Daniel Brewer, REALTOR®, Keller Williams Realty

Status: DRAFT on disk. Not published. Nothing was pushed, and no account was used.

This is a static site: plain HTML, one CSS file, one small JavaScript file. It has no framework, no external fonts, no trackers, no cookies, and no images. All links between pages are relative, so the site works at a GitHub Pages sub-path.

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page. Has the hours block and the `RealEstateAgent` JSON-LD. |
| `services/*.html` | 6 service pages. |
| `areas/*.html` | 4 area pages (places and property only). |
| `guides/index.html` | The 7 guides, each with a form button and the public PDF link. |
| `404.html` | Not-found page. |
| `sitemap.xml`, `robots.txt` | For search engines. |
| `assets/site.css` | All styles. |
| `assets/lead.js` | Keeps the `src` tag and adds it to each lead link. |
| `_tools/build.py` | Writes all pages. The constants are at the top. |
| `_tools/check.py` | Runs the checks (links, required text, banned words, phone, HTML, JSON-LD, contrast). |
| `_screenshots/` | Screenshots at 390 px and 1280 px. |

GitHub Pages (default Jekyll mode) does not publish folders that start with `_`. Do not add a `.nojekyll` file, or `_tools` and `_screenshots` will become public.

## How to change the site

1. Edit the text or a constant in `_tools/build.py`.
2. Run `python _tools/build.py`. It writes all pages again.
3. Run `python _tools/check.py`. The last line must be `RESULT: PASS`.

You can also edit an HTML file directly. If you do, the next run of `build.py` will overwrite the edit.

## Placeholders that remain

| Placeholder | Where | What to do |
|---|---|---|
| `https://brewerdw0.github.io/SITE-NAME/` | `BASE` in `_tools/build.py` and `_tools/check.py`. After a build it is in: the canonical link of each page, the JSON-LD `url` in `index.html`, the `<base>` tag in `404.html`, `sitemap.xml`, `robots.txt`. | Replace `SITE-NAME` with the repository name. Change `BASE` in both scripts and run `build.py`, or do one find-and-replace of the full string in the whole folder. |
| Logo | HTML comment `LOGO PLACEHOLDER` in the header and footer of each page. | No logo is used. Keller Williams logo use needs approval. |
| Hours | HTML comment `CONFIRM WITH DANIEL` in `index.html`. | Confirm or change. The hours are only in this one block. They are not in the JSON-LD. |

Note on `404.html`: it has a `<base>` tag with the placeholder address, because GitHub Pages shows this page at any path depth. Until the address is real, the page shows without styles when you open it from disk. This is expected.

## How to publish to GitHub Pages

1. Replace the `SITE-NAME` placeholder (see above). Run `build.py` and `check.py`.
2. On github.com, sign in as `brewerdw0`. Create a new public repository with the same name as you used for `SITE-NAME`.
3. Put the contents of this `site` folder in the root of the repository (upload in the browser, or `git init`, `git add .`, `git commit`, `git push`).
4. In the repository: Settings > Pages > Source: "Deploy from a branch" > Branch: `main`, folder `/ (root)` > Save.
5. Wait some minutes. Open `https://brewerdw0.github.io/SITE-NAME/`.
6. Test: open the address with `?src=gbp` at the end, click "Send a question", and confirm that the form address has `src=gbp`. Then open a wrong address and confirm that the 404 page shows with styles.
7. Put `https://brewerdw0.github.io/SITE-NAME/?src=gbp` in the website field of the Google Business Profile.
8. Optional: add the site to Google Search Console and send `sitemap.xml`.

## How the lead links work

- Each call-to-action is a link to the existing Google Apps Script lead page with `?src=site&offer=...`.
- `assets/lead.js` reads `src` from the address of the page the visitor opened (for example `?src=gbp`), keeps it in `sessionStorage` for the visit, and puts it in each lead link.
- With JavaScript off, the links keep `src=site`.
- The lead page code does not have `site` in its `SOURCES` list. It records an unknown tag as "Website / Landing page (direct)". To get a clearer label, add this line to `SOURCES` in the Apps Script code: `site: ['Website', 'Website (GitHub Pages)'],`
- `offer=question` is not in the lead page's offer list. It is harmless: the form opens with no offer selected.

## What Daniel must confirm

1. **Hours:** Mon-Sat 8 AM-7 PM, Sun 12-5 PM.
2. **Information About Brokerage Services link.** The site uses the link from the newest lead page code (`Index-v2.html`): a Google Drive file, which is the filled-in form for Keller Williams Realty. The older lead page, the email signature, and the PDF guides use the blank form on the TREC website (`https://www.trec.texas.gov/forms/information-about-brokerage-services`). Confirm that the Drive file is public ("anyone with the link") and is the current form. It is the constant `IABS` in `build.py`.
3. **Broker name.** The site shows "Keller Williams Realty" only. The lead page footer also shows "(KWATX Broker LLC)" and the broker license number. If the broker requires the entity name, add it to the footer in `build.py`.
4. **Service pages.** Each page lists steps and things the client receives (for example a short fact summary, a written value range, a list of contract deadlines, reports on showings). Confirm that each item is what Daniel does.
5. **Drone video** is not mentioned on the listing page. Add it only if Daniel has the FAA certificate for commercial drone work.
6. **Area pages.** Read each page and confirm the local facts (see the list of items in the build report).
7. **Guide PDFs.** The 7 Google Drive links come from `lead-magnets/REPLIES.md`. The PDFs show a business email address and the blank TREC form link. The site itself shows no email address.
8. **License form.** The site uses "TREC license 667590".
9. **Repository name** for `SITE-NAME`.
