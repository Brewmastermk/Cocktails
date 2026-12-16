# Pour 25.1

Documentation-only update: source comments explain responsibilities, migration, matching, storage and rendering. No intended behaviour or recipe changes.
Structural refactor of Pour 24. No database or authentication yet.

Export a JSON backup from each phone first. Upload all six application files together into the existing GitHub Pages folder, replacing index.html. Keep the same site address to retain pour-v1 local storage. Reload or accept the update. No build step needed.

index.html: markup; styles.css: styling; recipes.js: seed and published recipes; ingredients.js: aliases and matching; app.js: UI, storage, generated SVG artwork and online search; update.js: release checking. Classic scripts must retain their loading order. For future releases update the release meta, update.js release and asset query versions together.

Future cloud scope: shared recipes, variants, glasses, titles, cabinet stock and aggregate thumbs-up counts (atomic increments/decrements, minimum zero). Device-local My list, basket, shopping checklist, search selection, sorting and selected strength. Future authenticated Worker API and D1 database, JSON migration and revision checks. No cloud changes in this release.
