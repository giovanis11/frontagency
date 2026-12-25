# Front

This branch contains static HTML in Greek and English. The root serves Greek and `en/` serves English. Both versions use the same stylesheet, script and local fonts.

## Local development

Run `node build.mjs` after changing copy or markup in `build.mjs` or `sections.mjs`. Commit the generated HTML, sitemap and favicon alongside the source. Editing generated pages directly will lose changes on the next build. No npm dependencies are required.

Preview the generated site with `python3 -m http.server 5173 --bind 127.0.0.1`. Visit [the Greek homepage](http://127.0.0.1:5173/) and [the English homepage](http://127.0.0.1:5173/en/).

## Testing and review

Run `npm ci --prefix tests` for the optional test dependencies, then `npm test --prefix tests` for local URL, language, interaction and draft checks. The draft tests intercept email handoff. No messages are sent.

With the preview server running at the site root, open [the layout checker](http://127.0.0.1:5173/tests/layout.html?stay=1). It checks responsive layouts, keyboard and menu states, gallery controls, planner options and axe accessibility rules. Review the actual pages on representative devices before launch. The test tools do not ship as runtime scripts.

[Research notes](RESEARCH.md) explain the agency comparisons and source checks.

## Before publication

- Check the €400 starting price and agree on any advertised inclusions or taxes. The site gives no fixed price for other services.
- Test the quote handoff with the recipient's preferred mail client. The visitor sends the message manually. No form data is stored or submitted to a server.
- Confirm Front’s role on Marmoris Cruises, whose current footer credits GNT Media. Review the project descriptions and live links with the team. The previous percentages had no stated baseline or reporting period and are omitted pending verification.
- Verify that the deployment uses the canonical domain `frontagency.com` and serves the English subdirectory.
