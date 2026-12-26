#!/usr/bin/env bash
# Joins the game into one page, as it is published, and runs tests/test.html on it in headless Chrome. Set CHROME if Chrome is somewhere else.
cd "$(dirname "$0")/.." || exit 1
CHROME=${CHROME:-$(command -v google-chrome || echo "/c/Program Files/Google/Chrome/Application/chrome.exe")}
PY=$(command -v python3 >/dev/null && python3 -c '' 2>/dev/null && echo python3 || echo python)
site=$(mktemp -d)
games=$(ls */game.js | xargs -n 1 dirname) # every folder with a game.js is a game
cp -r ./*.* js shared games shots voice $games tests "$site" && "$PY" "$site/seo.py" && "$PY" inline.py > "$site/index.html" && "$PY" inline.py kitty.html > "$site/kitty.html" || exit 1
for f in $games; do "$PY" inline.py $f/index.html > "$site/$f/index.html" || exit 1; done
# the usual "python -m http.server" keeps only 5 connections waiting: four browsers at once got refused
"$PY" -c 'import sys, functools, http.server as h
h.ThreadingHTTPServer.request_queue_size = 128
h.ThreadingHTTPServer(("127.0.0.1", 8124), functools.partial(h.SimpleHTTPRequestHandler, directory=sys.argv[1])).serve_forever()' "$site" >/dev/null 2>&1 & server=$!
profile=$(mktemp -d)
trap 'kill $server; rm -rf "$profile" "$site"' EXIT
curl -s --retry 20 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:8124/
# five parts at the same time, each in its own browser; its clock runs ahead while a page waits for a file, so the real limit is timeout
part() { timeout 420 "$CHROME" --headless=new --no-first-run --user-data-dir="$profile/$1" --window-size=800,900 --virtual-time-budget=1000000000 --dump-dom "http://127.0.0.1:8124/tests/test.html#$1" 2>/dev/null | sed -n '/<pre/,/<\/pre>/p' > "$profile/$1.txt"; }
parts=${*:-1 2 3 4 5} # bash tests/run.sh 4 repeats only the fourth
jobs=
for i in $parts; do part "$i" & jobs="$jobs $!"; done
wait $jobs
out=$(for i in $parts; do cat "$profile/$i.txt"; done)
grep -v '^RESULT' <<<"$out"
for i in $parts; do [ -s "$profile/$i.txt" ] || echo "FAIL part $i did not finish in 7 minutes"; done
[ "$(grep -c 'RESULT: ALL PASSED' <<<"$out")" = $(wc -w <<<"$parts") ] && echo "RESULT: ALL PASSED" || { echo "RESULT: FAILED"; exit 1; }
