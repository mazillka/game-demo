"""Prints a page with its styles, scripts, .webp and .svg pictures put inside it: python inline.py zoryk/index.html

Without a name it takes index.html.

GitHub publishes that single page, so a phone never mixes files of two versions. Not needed for local work.
"""
import base64, os, re, sys
from pathlib import Path
from seo import described

source = Path(__file__).parent / (sys.argv[1] if len(sys.argv) > 1 else 'index.html')
root = source.parent
text = lambda name: (root / name).read_text('utf-8')
# addresses inside a stylesheet start from its own folder, but once inside the page they start from the page's folder
css = lambda name: re.sub(r'url\((["\']?)(?!data:|#)([^)"\']+)\1\)', lambda m: f'url({os.path.relpath((root / name).parent / m[2], root)})'.replace(os.sep, '/'), text(name))
page = described(source, text(source.name))
page = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f'<style>\n{css(m[1])}</style>', page)
kind = {'webp': 'image/webp', 'svg': 'image/svg+xml'}
data = lambda name: base64.b64encode((root / name).read_bytes()).decode()
# pictures first: a script may build an address from a template, that picture stays a separate file
page = re.sub(r'src="([^"]+\.(webp|svg))"', lambda m: f'src="data:{kind[m[2]]};base64,{data(m[1])}"', page)
page = re.sub(r'<script src="([^"]+)"></script>', lambda m: f'<script>\n{text(m[1])}</script>', page)
left = re.findall(r'<script src=[^>]*>|<link rel="stylesheet"[^>]*>', page)
if left:
    sys.exit(f'Not put inside the page: {left}')
sys.stdout.buffer.write(page.encode())
