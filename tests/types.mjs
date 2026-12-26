// Reads the plain JavaScript of every page with the TypeScript checker; nothing is compiled or rewritten.
// Run: npx -y -p typescript@5.9.3 node tests/types.mjs
import { createRequire } from 'node:module';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { delimiter, dirname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
// npx only puts the package's commands on PATH; the package itself lies next to them
const home = process.env.PATH.split(delimiter)
  .map((p) => join(p, '../typescript'))
  .find((p) => existsSync(join(p, 'package.json')));
if (!home) throw new Error('TypeScript not found. Run: npx -y -p typescript@5.9.3 node tests/types.mjs');
const ts = createRequire(import.meta.url)(home);

// Only mistakes that break a game. The code has no type notes, so the other messages are mostly noise.
const BROKEN = {
  2304: 'unknown name',
  2552: 'unknown name',
  2451: 'the name is declared twice',
  2300: 'the name is declared twice',
  2588: 'a constant is changed',
  2448: 'used before it is declared',
  2554: 'wrong number of arguments',
  2555: 'wrong number of arguments',
  2367: 'the comparison is always false',
  1117: 'the same key twice in one object',
};
const name = (f) =>
  resolve(f)
    .slice(root.length + 1)
    .replaceAll('\\', '/');
const options = {
  allowJs: true,
  checkJs: true,
  noEmit: true,
  skipLibCheck: true,
  strict: false,
  noImplicitAny: false,
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.None,
  lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
  types: [],
  moduleDetection: ts.ModuleDetectionKind.Legacy,
};
const host = ts.createCompilerHost(options),
  read = host.getSourceFile,
  cache = new Map();
host.getSourceFile = (f, ...a) => cache.get(f) ?? (cache.set(f, read(f, ...a)), cache.get(f));

const seen = new Map(), // mistake → on how many pages
  loads = new Map(); // file → on how many pages
let pages = 0;
for (const page of globSync(['index.html', 'kitty.html', '*/index.html'], { cwd: root })) {
  const html = readFileSync(join(root, page), 'utf8'),
    files = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => resolve(root, dirname(page), m[1]));
  if (!files.length) continue;
  pages++;
  for (const f of files) loads.set(name(f), (loads.get(name(f)) ?? 0) + 1);
  const here = new Set();
  // all files of a page share one set of names, so every page is a program of its own
  const program = ts.createProgram(files, options, host);
  for (const d of ts.getPreEmitDiagnostics(program)) {
    if (!d.file || d.file.fileName.includes('node_modules') || !(BROKEN[d.code] || d.code < 2000)) continue;
    const { line } = d.file.getLineAndCharacterOfPosition(d.start),
      file = name(d.file.fileName);
    here.add(
      `${file}:${line + 1} ${BROKEN[d.code] ?? 'syntax'}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')} [TS${d.code}]`,
    );
  }
  for (const m of here) seen.set(m, (seen.get(m) ?? 0) + 1);
}
// A shared file may use a name that only some pages have (it asks first), so it is wrong only when it is wrong on every page.
const found = [...seen].filter(([m, n]) => n == loads.get(m.split(':')[0])).map(([m]) => m);
for (const f of found) console.log(process.env.GITHUB_ACTIONS ? f.replace(/^(.+?):(\d+) /, '::error file=$1,line=$2::') : f);
console.log(`${pages} pages read, ${found.length} mistakes`);
process.exit(found.length || pages < 30 ? 1 : 0);
