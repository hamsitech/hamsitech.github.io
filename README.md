# Hamsi Tech website

Static site served by GitHub Pages at https://hamsi.tech/ (custom domain set in `CNAME`; DNS is on Cloudflare).

```
index.html            Studio home: list of games and contact
assets/site.css       Shared notebook-paper style
assets/lang.js        Shows one language at a time
assets/fonts/         Caveat font (SIL Open Font License, see OFL.txt)
<game>/index.html     Game page
<game>/icon.png       Game icon, 256 × 256
<game>/privacy/       Game privacy policy (linked from the app and the store listing)
zup/delete-data/      How to delete Zup data (linked from the Play Console)
zup/c/                Landing page for Zup challenge links
404.html              Not found page
app-ads.txt           Authorised ad sellers (AdMob publisher ID), read by ad networks
```

## Languages

Every page holds one `<section id="xx" lang="xx" data-title="…">` per language: en, tr, de, es, pt, fr, it, pl, id, ru. `assets/lang.js` shows the one in the address (`#de`), or else the visitor's own, or else English. Without JavaScript all of them show, one below the other. When a text changes, change it in every section; when a policy changes, change its date too.

## Adding a game

1. Copy `zup/` to `<game>/` and replace the icon, texts and privacy policy.
2. Add a card for it to the list in `index.html`.
3. Link `https://hamsi.tech/<game>/privacy/` from the app and the store listing.

Old `hamsitech.github.io` addresses redirect to `hamsi.tech`.
