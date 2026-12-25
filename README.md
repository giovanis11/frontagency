# Front

This branch contains static HTML in Greek and English. The root serves Greek and `en/` serves English. Both versions use the same stylesheet, script and local fonts.

## Local development

Run `node build.mjs` after changing copy or markup in `build.mjs`. Commit the generated HTML, sitemap and favicon alongside the source. Editing generated pages directly will lose changes on the next build. No npm dependencies are required.

Preview the generated site with `python3 -m http.server 5173 --bind 127.0.0.1`. Visit [the Greek homepage](http://127.0.0.1:5173/) and [the English homepage](http://127.0.0.1:5173/en/).

## Before publication

- Check the €400 starting price and agree on any advertised inclusions or taxes. The site gives no fixed price for other services.
- Test the quote handoff with the recipient's preferred mail client. The visitor sends the message manually. No form data is stored or submitted to a server.
- Review the project descriptions and live links with the team. The previous percentages had no stated baseline or reporting period and are omitted pending verification.
- Verify that the deployment uses the canonical domain `frontagency.com` and serves the English subdirectory.
