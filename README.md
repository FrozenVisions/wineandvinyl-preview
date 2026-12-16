# Wine & Vinyl — sales preview

Static preview site for Wine & Vinyl, a new independent second-hand record shop in Somerset. Made by [WholeLottaSites](https://wholelottasites.co.uk) for the prospect to look at.

The shop’s domain, wineandvinyl.co.uk, is not configured or linked from this site. The whole preview is `noindex` (`robots` meta and `robots.txt`).

## Preview locally

From this folder:

```bash
python3 -m http.server 8765
```

The published preview is a GitHub Pages project site, so every asset and internal link is rooted at `/wineandvinyl-preview/`.

Pages: `/`, `/shop/`, `/record/?id=oasis-morning-glory`, `/basket/`, `/sell/`, `/about/`, `/logos/`.

The basket, newsletter and sell form stay in the browser. Nothing is sent and nothing is for sale.

## Logos

The header uses Pour: a record seen from above, its label a glass of wine. Bowl and Seal are the other two options. Lockups, square marks and transparent 1200px PNGs are in `public/logos/new/`. The six earlier sketches stay in `public/logos/`. The header choice is stored in `localStorage` (`wv-mark`). The favicon is the simplified Pour mark.

`npm run logos` redraws only the earlier sketches. The new marks and the favicon come from `node scripts/build-new-logos.mjs`.

## Placeholders

Address, opening hours, phone, map, stock, prices, grades, the newsletter and the sell form are placeholders. Listings are labelled example records. Sleeve images are real covers from the Cover Art Archive, saved in `public/covers/` and shown as examples, not this shop's stock.
