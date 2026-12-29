# Boarded.ca

## Build and restore

Clone this repository and run `node tools/release.cjs` from the project root with Node.js 22 or newer. The build uses only Node's standard library and the files in this repository. The resulting `dist/` directory contains the public site. Upload its contents, including `.htaccess`, to the dedicated Boarded.ca web root on a compatible HTTPS Apache or LiteSpeed host. Keep the project root outside the public directory. Running the release command replaces the generated `dist/` folder.

The English homepage uses `/`. French starts at `/fr.html`. The public site includes 770 canonical pages, a bilingual 404 page, robots.txt and sitemap.xml. The site uses direct multipart Formspree uploads for the team. It sends no automated customer emails. See [delivery](DELIVERY.md).

The guide directory and seventeen articles are available in both languages. Edit `site/guides.js` for the copy, sources and cross-links and `tools/guide-art.cjs` for the streetscape and drawings. Keep existing article order and paths stable. Append new articles and update the expected page count in the regression tests. Start the private preview with `node tools/build.cjs` and `.venv/bin/python preview.py`.

The situation picker, service-specific pricing notes and optional request details use `site/content.js`. Run `node tools/situations-check.cjs chrome` and `node tools/situations-check.cjs webkit` against the private preview for the six guided paths and mobile actions. The public form tests check the translated preferences in the intercepted message.

Run `node tools/guides-check.cjs chrome` and `node tools/guides-check.cjs webkit` with the preview server running to check both languages, navigation, filters and quote context. Append `release` to test the static export offline.

Run `node tools/keyword-check.cjs dist` to check every canonical page’s title, service and city slug, visible H1 and opening paragraph. Add an output filename as a second argument to save the results as CSV. The test permits French articles at the start of a sentence, handles accents and the shared city keys for Québec City and Grand Sudbury, and excludes the two language homepages from slug checks.

To check the release in Chrome and WebKit, install Playwright and Sharp, provide Chrome and install the Playwright WebKit browser. Run `node tools/public-check.cjs` and `node tools/public-check.cjs webkit`. Both commands exercise all five forms in both languages with external traffic intercepted.

## Preview

Run `node tools/build.cjs` to regenerate the local static preview inside `site/`. The release command does this too. For local submissions see [preview instructions](PREVIEW.md). The preview keeps the public submission script disabled.

## Bilingual lead forms

[Local preview and inbox instructions](PREVIEW.md) · [Toronto emergency request](http://127.0.0.1:49762/emergency-board-up-toronto.html#urgent) · [Demande à Montréal](http://127.0.0.1:49762/placardage-urgence-montreal.html#urgent)

After installing the preview requirements, run `.venv/bin/python preview.py` from this workspace. The private loopback server activates local test submissions. Opening [English](site/index.html) or [French](site/fr.html) directly supports offline drafts only.

- The form logic in `site/inquiry.js` uses the page context and planner state in `site/app.js`. Direct links support `#quote` or `#urgent` on emergency pages. No contact details are added to URLs.
- Each service or product has separate questions, quantities, dates and optional attachments. Urgent board-up and phone follow-up require a callback number. Email is required only when the customer selects email follow-up. Photo and project drafts are separated by page city and offering. Contact details persist across drafts in the open tab. The directory recognises an exact city search and the selected service. National pages accept a city or postal code.
- Run `node tools/forms-check.cjs` and `node tools/forms-check.cjs webkit` with the virtual environment active, Playwright, Sharp, Chrome and WebKit. Each test starts a separate preview server with a temporary inbox, checks all ten language and offering combinations with actual image uploads, and removes its test data.

## Motion

Run `node tools/build.cjs` to regenerate the shield, incident and street illustrations from `tools/guide-art.cjs` and `site/assets/shield.svg`. Edit their timing in `site/motion.css`. The six incident cards and all seventeen guide headers in both languages play once as they come into view. Hover or focus a card to replay it or preview the illustration on a guide link. Reduced motion keeps the illustrations still.

On the home, service, product and city pages, the How it works section uses inline SVGs in `site/layout.js` and a visibility observer in `site/app.js`. Steps that enter the viewport together animate in order. To check scrolling, replay, keyboard activation, quotes and reduced motion, run `node tools/process-check.cjs` and `node tools/process-check.cjs webkit` against the local preview.

With the preview running, use `node tools/motion-check.cjs` and `node tools/motion-check.cjs webkit` to check both languages at phone and desktop widths. Add `remote` to test the public site without submitting forms.

## City directory


The 120 selected cities and communities include all 10 provinces and 3 territories. Each has three services in two languages, or 720 local pages. The two directories, 12 home and offering pages, two guide indexes and 34 articles bring the total to 770. The directory also has 25 inquiry locations without their own landing pages. Listings are for inquiries and do not establish local staffing, service availability or response times. Before launch verify each market and operational scope.

- Use the Cities menu or a service page’s city link. The search ignores accents, punctuation and spaces. Select a province or territory and service to narrow the list. The map shows three street references in a portion of each city. Select one or enter a nearby intersection. No address lookup, external map tiles or location tracking are used.
- The source for the local geography is the [Statistics Canada 2025 Road Network File](https://www150.statcan.gc.ca/n1/en/catalogue/92-500-X2025001), including local extracts from the portfolio geography cache and additional road queries from the same public data. The extracts are generalized for visual orientation. They are not routing instructions or service boundaries. Street labels can omit directional suffixes. The maps credit Statistics Canada in both languages.

Maps are based on the [Statistics Canada 2025 Road Network File](https://www150.statcan.gc.ca/n1/en/catalogue/92-500-X2025001). The geographic data and SVGs needed by the site are already included. These maps illustrate nearby roads for intake and are not routing instructions.

## Editing

Edit the bilingual catalog in `site/content.js`, page content in `site/pages.js`, shared layout in `site/layout.js` and city content in `site/cities.js`. Interactive state and validation live in `site/app.js` and `site/inquiry.js`. Regenerate the release after changes.

## National coverage and conversion preview

Run `.venv/bin/python preview.py --port 49763` for a separate private preview on the same Mac. Run `BOARDED_PREVIEW=http://127.0.0.1:49763/ node tools/rollout-check.cjs` with Chrome installed, then add `webkit` to run WebKit. These checks intercept submissions. The locally served preview only saves test requests on this Mac. Offline copies allow drafts, with no submission endpoint.

- Edit comparison packages and sample project selections in `site/options.js` and `site/app.js`. The budget uses customer-entered rates. The form submits dimensions and choices, excluding the private rates and budget total. All upgrades are subject to scope and availability. The gallery contains examples, with no claims that they are completed client jobs.
- Local profiles use [Statistics Canada 98-10-0240-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810024001), 2021 Census private households, rounded percentages for selected dwelling types. To rebuild from the English CSV use `unzip -p 98100240-eng.zip 98100240.csv | python3 tools/housing.py`. The script maps New Brunswick boundaries and combines the two namesakes for North Vancouver and Langley. Sydney uses Cape Breton and Fort McMurray uses Wood Buffalo. The supersets are labelled. Confirm permit references with the linked municipalities before making site-specific commitments.
- The private footer lists action counts for this document session. Production counts a phone tap, form opening, review, delivery acceptance or failed delivery through a same-site request to `assets/event.svg`. No third-party analytics, storage identifier or form content is used. Normal hosting access logs can contain network information. Protect access to those logs. The browser skips measurement when GPC or DNT is set. No automated customer email is configured.
- On the host, check whether the access log retains the query string and whether the response honours no-store. Run `python3 tools/events.py < access.log > counts.csv` in a private folder with the site's Apache access log. The script exports daily aggregate counts by action, language, page category and offering. Counts may include repeat actions. A click does not establish a completed call. A delivery receipt does not establish a booking. Use team records for qualified leads and revenue.
- The seven new guides in each language were released on December 29, 2026. Keep the original guides' dates and change revision dates only when content changes.
