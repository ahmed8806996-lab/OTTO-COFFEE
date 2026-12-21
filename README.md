# OTTO menu website

Plain HTML + CSS + JavaScript. No build step, no libraries, no internet needed.

    index.html     page structure (header, hero, menu, product page, footer)
    css/style.css  all styling (light + dark mode, right-to-left for Arabic)
    js/app.js      logic: language switch, search, categories, product pages
    data/menu.js   ALL text and prices, English + Arabic (UI strings, categories, items)
    images/        product photos (webp)

## Edit
- Item, price or description: data/menu.js. Each item is { n:[en,ar], p:price, f:"photo.webp" or "", d:[en,ar] }.
- Photo: put the file in images/ and set f. An empty f shows a cup or dessert icon.
- Brand name: search for OTTO in index.html and data/menu.js. TikTok link: footer in index.html.
- Each item has its own link, e.g. index.html#item-12 (the number is its position in menu.js, from 0;
  it shifts if you insert items). Useful for QR codes.
- The chosen language is remembered in the browser (localStorage key "otto-lang").

## Publish
Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages) or open index.html directly.
The single-file version (index.html delivered next to this zip) has everything inlined, photos included.
