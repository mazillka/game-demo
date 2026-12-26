"""What search engines and AI assistants read. The games draw themselves with scripts, and many robots run none.

inline.py calls described() for every page it joins. When publishing, `python seo.py` also writes sitemap.xml and llms.txt.
Everything comes from the <title> and the description of each page, so a new game needs nothing here.
"""
import json, re
from html import escape, unescape
from pathlib import Path

ROOT = Path(__file__).parent
SITE = 'https://mazillka.github.io/kids-games/'
NAME = 'Ігри для малят'
HELPERS = {'album', 'plan', 'talk', 'print', 'bubble'}  # pages without levels


def about(page):
    title = unescape(re.search('<title>(.*?)</title>', page)[1])
    return title, unescape(re.search('name="description" content="([^"]*)"', page)[1])


def pages():
    """folder → (title, description), in the order of the main page, so that a hidden game never gets here"""
    main = (ROOT / 'index.html').read_text('utf-8')
    names = list(dict.fromkeys(re.findall(r'href="(\w+)/"', main))) + ['print', 'bubble']
    return {n: about((ROOT / n / 'index.html').read_text('utf-8')) for n in dict.fromkeys(names)}


def described(source, page):
    if 'content="noindex"' in page:
        return page
    title, text = about(page)
    folder = '' if source.parent.resolve() == ROOT.resolve() else source.parent.name
    url = SITE + (folder and folder + '/')
    free = {
        'inLanguage': ['uk', 'en'],
        'isAccessibleForFree': True,
        'audience': {'@type': 'PeopleAudience', 'suggestedMinAge': 3, 'suggestedMaxAge': 8},
    }
    if folder:
        data = {'@type': 'WebPage' if folder in HELPERS else ['VideoGame', 'WebApplication'], 'name': title, 'url': url, 'description': text, **free}
        if folder not in HELPERS:
            data |= {
                'genre': 'Educational',
                'applicationCategory': 'GameApplication',
                'operatingSystem': 'Any',
                'gamePlatform': 'Web browser',
                'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'UAH'},
            }
        if picture := re.search('og:image" content="([^"]*)"', page):
            data['image'] = picture[1]
        data['isPartOf'] = {'@type': 'WebSite', 'name': NAME, 'url': SITE}
        page = page.replace(f'<title>{escape(title, False)}</title>', f'<title>{escape(title, False)} · {NAME}</title>')
        # the first words of the page for those who run no scripts
        page = page.replace('<body>', f'<body><noscript><h1>{escape(title)}</h1><p>{escape(text)}</p><a href="../">{NAME}</a></noscript>', 1)
    else:
        games = pages()
        data = {'@type': 'WebSite', 'name': NAME, 'alternateName': 'Kids Games', 'url': url, 'description': text, **free, 'hasPart': [
            {'@type': 'VideoGame', 'name': t, 'url': f'{SITE}{n}/', 'description': d} for n, (t, d) in games.items() if n not in HELPERS
        ]}

        def tile(m):
            t, d = games[m[2]]
            return f'{m[1]}<b>{escape(t)}</b><span>{escape(d)}</span>'

        page = re.sub(r'(<a href="\w+/" data-game="(\w+)">.*?)<b></b><span></span>', tile, page)
    script = json.dumps({'@context': 'https://schema.org', **data}, ensure_ascii=False).replace('<', '\\u003c')
    return page.replace('</head>', f'<link rel="canonical" href="{url}">\n<script type="application/ld+json">{script}</script>\n</head>', 1)


if __name__ == '__main__':
    games = pages()
    urls = [SITE, SITE + 'about.html', *(f'{SITE}{n}/' for n in games)]
    (ROOT / 'sitemap.xml').write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f'<url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n', 'utf-8')
    line = lambda n: f'- [{games[n][0]}]({SITE}{n}/): {games[n][1]}\n'
    (ROOT / 'llms.txt').write_text(
        f"""# {NAME} (Kids Games)

> {about((ROOT / 'index.html').read_text('utf-8'))[1]}

Free browser games in Ukrainian (and English) for children aged about 3 to 8. No ads, no accounts, no tracking, no purchases. They work offline and can be installed on Android, iPhone and iPad from the browser. A child cannot lose; tasks are read aloud, so reading is not needed.

- [Про ігри, для дорослих / About, for parents]({SITE}about.html)
- [Source code](https://github.com/mazillka/kids-games)

## Ігри
{''.join(line(n) for n in games if n not in HELPERS)}
## Для дорослих
{''.join(line(n) for n in games if n in HELPERS)}""", 'utf-8')
