# Team lead notifications

The public release uses `production/live.js` on the two authorized HTTPS hosts. The browser submits multipart data directly to Formspree after the customer reviews their request. The Formspree workflow sends the team notification. Leave Auto Response disabled. Customers see a reference number on screen. A callback requires a phone number. An email address is required only when email follow-up is selected.

The form includes contact details, city, language, service, page URL without query strings, project details, reference and up to four photos. The public script re-encodes images in the browser, strips original filenames and metadata, and scales the long side to at most 3,200 pixels. Input limits are 10 MB and 50 megapixels per photo. In-flight submissions lock the send button. If a timeout leaves delivery uncertain, check for matching references in Formspree before acting twice.

Monitor the Formspree team workflow, submission archive and file quota. No Python process, scheduled task or SMTP sender is required for the static site. The endpoint is a public form identifier. Keep all account credentials and submissions private.

## Alternative Python gateway

The included `delivery.py` gateway is an optional alternative for hosts that support Python. It is separate from the static release. Do not enable both. For gateway mode, replace the HTML reference to `live.js` with `preview.js` in the production generator, serve that script from the gateway and rebuild. Use the following instructions only for this alternate mode.

The browser sends one same-origin POST to `/api/requests`. The Python gateway uses [Formspree file uploads](https://help.formspree.io/articles/building-your-form/file-uploads/) at `https://formspree.io/f/xvkrdnbr`. It forwards contact details and preferences, city, source page, language, reference, all completed project fields and estimates, and up to four images. When provided, the email field supplies the customer reply address. The subject identifies urgent requests, service, language and reference. Formspree handles the team notification to the address configured in its workflow. Check photo links and access in that notification during the live test. The uploads are also accessible in Formspree's submission archive. Monitor its file storage quota.

The server decodes photos, applies orientation and re-encodes them with generic names. The original file names and embedded metadata stay out of the notification. Temporary copies are removed after forwarding. A single uploaded image is limited to 10 MB and 50 megapixels. The gateway rejects a re-encoded image over 25 MB.

## Optional gateway setup

Use a host with Python 3.12+ and persistent local storage. A static host can proxy both delivery routes to this host. Keep the project root, database and logs outside the public site.

1. Install `.venv/bin/python -m pip install -r requirements-delivery.txt`. Set `BOARDED_STATE` to the absolute path of a private, persistent directory for duplicate protection and request limits.
2. From the project root, run `.venv/bin/gunicorn --bind 127.0.0.1:8100 --timeout 95 --workers 2 'delivery:create_app()'` under a process manager. Serve only `site/` as static files. At the HTTPS reverse proxy for `boarded.ca` or `www.boarded.ca`, forward `/preview.js` and `/api/requests` to this process, preserving the public Host and Origin headers. Disable caching for those routes. Set a 41 MB request limit, suitable request timeouts and per-client abuse controls before the upload reaches Python. Keep the same-origin content security policy. The private `preview.py` server is only for local use.
3. Test English and French requests with a non-sensitive photo. Verify the team notification, matching reference, contact preference, photo access and submission archive. Verify that no message goes to the customer.

## Failures and privacy

The gateway returns a reference after Formspree accepts the request. Repeated submissions of the same accepted draft return its original reference for seven days. A timeout after Formspree accepts the upload can still leave delivery uncertain. Check matching references before acting twice.

SQLite stores the request ID, submission time, status and selected contact for a limit of five submissions per hour per contact. On subsequent requests the gateway clears contacts from accepted requests older than an hour and deletes accepted rows older than seven days. Check stalled uploads against the Formspree archive. The database contains no photos or notes. Set retention separately in Formspree and the team mailbox.

## Local verification

For automated checks, install Playwright, Chrome, WebKit and Sharp. With the virtual environment active, run the commands below from the project root. Delivery tests intercept Formspree requests and check that the gateway never contacts a mail server.

```sh
node tools/forms-check.cjs
node tools/forms-check.cjs webkit
node tools/delivery-check.cjs
node tools/delivery-check.cjs webkit
```
