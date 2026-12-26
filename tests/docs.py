"""Compares what can be counted in the .md files with the project: python tests/docs.py [number of tests that passed]

Meaning still has to be read by someone: see the skill update-docs.
"""
import os, re, sys
from pathlib import Path

os.chdir(Path(__file__).parent.parent)
read = lambda f: Path(f).read_text('utf-8')
docs = [*Path('.').glob('*.md'), *Path('.claude/skills').glob('*/SKILL.md')]
wrong = []


def check(ok, text):
    if not ok:
        wrong.append(text)


games = re.findall(r'data-game="(\w+)"', read('index.html'))
count = len(games)
for f in ['README.md', 'index.html']:
    found = {int(n) for n in re.findall(r'(\d+) (?:безкоштовн|free browser)', read(f))}
    check(found == {count}, f'{f}: says {sorted(found)} games, there are {count}')
check(f'| {count + 1} (one is hidden)' in read('CHANGELOG.md'), f'CHANGELOG.md: the table at the top must say {count + 1} games (one is hidden)')
for g in games:
    check(f'kids-games/{g}/' in read('README.md'), f'README.md: no row for {g}/')
for d in sorted(p.parent.name for p in Path('.').glob('*/index.html')):
    check(f'`{d}/`' in read('AGENTS.md'), f'AGENTS.md: {d}/ is not in the table')
for s in Path('.claude/skills').glob('*/SKILL.md'):
    check(f'`{s.parent.name}`' in read('AGENTS.md'), f'AGENTS.md: the skill {s.parent.name} is not listed')

stages = re.search(r'const STAGES = \{(.*?)\}', read('shared/common.js'), re.S)[1]
stickers = sum(map(int, re.findall(r': (\d+)', stages)))
check(f'їх {stickers}' in read('README.md'), f'README.md: there are {stickers} stickers')

# files that appear only while publishing, or belong to another repository
elsewhere = {'llms.txt', 'sitemap.xml', 'robots.txt', 'liltts.pt'}
kinds = r'\.(js|mjs|md|py|css|html|sh|yml|json|txt|svg|webp|jpg)'
names = {f for folder, _, files in os.walk('.') if '.git' not in Path(folder).parts and 'node_modules' not in folder for f in files}
for f in docs:
    text = read(f)
    for word in dict.fromkeys(re.findall(r'`/?([\w./-]+)`', text)):
        if re.search(r'\w' + kinds + '$', word) and word not in elsewhere:
            here = Path(word).exists() if '/' in word else word in names
            check(here, f'{f.as_posix()}: there is no {word}')
    for link in re.findall(r'\]\((?!https?:|#|mailto:)([^)\s#]+)', text) + re.findall(r'(?:src|href)="(?!https?:|#)([^"]+)"', text):
        check((f.parent / link).exists(), f'{f.as_posix()}: the link {link} leads nowhere')

tests = re.search(r'There are (\d+) automatic tests', read('CHANGELOG.md'))
check(tests, 'CHANGELOG.md: the line with the number of tests is gone')
if tests and len(sys.argv) > 1:
    check(tests[1] == sys.argv[1], f'CHANGELOG.md: says {tests[1]} tests, {sys.argv[1]} passed')

for w in wrong:
    print(('::error::' if os.getenv('GITHUB_ACTIONS') else '') + w)
print(f'{len(docs)} files read, {len(wrong)} out of date')
sys.exit(bool(wrong))
