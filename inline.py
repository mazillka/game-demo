"""Prints index.html with the styles, scripts and cat pictures put inside it.

GitHub publishes that single page, so a phone never mixes files of two versions. Not needed for local work.
"""
import base64, re, sys
from pathlib import Path

root = Path(__file__).parent
text = lambda name: (root / name).read_text('utf-8')
page = text('index.html')
page = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f'<style>\n{text(m[1])}</style>', page)
page = re.sub(r'<script src="([^"]+)"></script>', lambda m: f'<script>\n{text(m[1])}</script>', page)
page = re.sub(r'src="([^"]+\.webp)"', lambda m: 'src="data:image/webp;base64,%s"' % base64.b64encode((root / m[1]).read_bytes()).decode(), page)
left = re.findall(r'<script src=[^>]*>|<link rel="stylesheet"[^>]*>', page)
if left:
    sys.exit(f'Not put inside the page: {left}')
sys.stdout.buffer.write(page.encode())
