---
name: search-and-ai
description: Keep the games easy to find in Google, Bing and AI assistants - titles, descriptions, sitemap, llms.txt, structured data. Use for SEO, GEO, indexing, sharing pictures, or after adding, renaming or hiding a page.
---

# Search engines and AI assistants

The games draw themselves with scripts, and most AI robots run none. `seo.py` therefore adds plain text while publishing: `inline.py` calls it for every page. It writes the address (canonical), schema.org data and the first words of the page; `python seo.py` writes `sitemap.xml` and `llms.txt`.

All of it comes from two lines of each page, so write them well:

- `<title>`: the name of the game. The site name is added.
- `description`: what the child does, for whom, "безкоштовна", up to 160 letters. Only what is true.

Also:

- A new game needs `shots/og/<game>.jpg`, 1200×630.
- `about.html` answers the questions of parents in plain HTML. The answers stand there twice: in the text and in the `FAQPage` data. Change both; a test compares them.
- `kitty.html` stays out of everything.
- Never write reviews, ratings or numbers of players that do not exist.

## Check

```
python inline.py sums/index.html | head -40
```

After publishing: https://validator.schema.org and https://search.google.com/test/rich-results.

## Only the owner can

- Add the site in Google Search Console and Bing Webmaster Tools and send them `https://mazillka.github.io/kids-games/sitemap.xml`. Robots read `robots.txt` only at `mazillka.github.io`, which is another repository; a line `Sitemap:` with this address belongs there.
- Get links from other sites: it helps more than any tag.

Bing learns about new versions by itself: the publishing job tells IndexNow.
