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

The header uses the chosen engraving: a cropped mark beside a Fraunces wordmark. The full picture is on the home page. Pour, Bowl and Seal stay in `public/logos/new/`. The six earlier sketches stay in `public/logos/`. The original engraving and the derived files are in `public/logos/chosen/`. The header choice is stored in `localStorage` (`wv-lockup`). The favicon and apple touch icon are taken from the mark.

`npm run logos` redraws only the earlier sketches. Pour, Bowl and Seal come from `node scripts/build-new-logos.mjs`. That script also rewrites `favicon.svg`, which this site no longer uses.

## Placeholders

Address, opening hours, phone, map, stock, prices, grades, the newsletter and the sell form are placeholders. Listings are labelled example records. Sleeve images are real covers from the Cover Art Archive, saved in `public/covers/` and shown as examples, not this shop's stock.
