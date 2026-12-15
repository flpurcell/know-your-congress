# Know your Congress (stand-alone)

A flashcard and quiz app for the 535 members of the 120th Congress (seated January 3, 2027).
It runs fully in the browser, works offline after the first visit, and saves notes and progress only on the device.

## Publish on GitHub Pages
1. Put these files at the top level of a GitHub repository.
2. In the repository, open Settings > Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. After about a minute the site is at `https://<your-username>.github.io/<repository-name>/`.

## Install on iPhone
Open the site in Safari, tap Share, then Add to Home Screen.

## Updating
After changing any file, edit `VERSION` in `sw.js` so phones pick up the new files.

Data: unitedstates/congress-legislators (public domain), 2026 election results from news reports and Wikipedia, LinkedIn IDs from Wikidata.

## Updating the data
1. Replace `members.json` and the `photosN.json` packs.
2. In `data.json`, set `updated` to today's date and `packs` to the number of photo packs.
3. If `sw.js` or `index.html` changed, bump `VERSION` in `sw.js`.
4. On the phone, open Settings and tap **Sync now**.
