# Hamsi Tech website

Static site served by GitHub Pages at https://hamsi.tech/ (custom domain set in `CNAME`; DNS is on Cloudflare).

```
index.html            Studio home: list of games and contact
assets/site.css       Shared notebook-paper style
assets/fonts/         Caveat font (SIL Open Font License, see OFL.txt)
<game>/index.html     Game page
<game>/icon.png       Game icon, 256 × 256
<game>/privacy/       Game privacy policy (linked from the app and the store listing)
404.html              Not found page
app-ads.txt           Authorised ad sellers (AdMob publisher ID), read by ad networks
```

## Adding a game

1. Copy `zup/` to `<game>/` and replace the icon, texts and privacy policy.
2. Add a card for it to the list in `index.html`.
3. Link `https://hamsi.tech/<game>/privacy/` from the app and the store listing.

Old `hamsitech.github.io` addresses redirect to `hamsi.tech`.
