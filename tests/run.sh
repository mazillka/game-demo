#!/usr/bin/env bash
# Joins the game into one page, as it is published, and runs tests/test.html on it in headless Chrome. Set CHROME if Chrome is somewhere else.
cd "$(dirname "$0")/.." || exit 1
CHROME=${CHROME:-$(command -v google-chrome || echo "/c/Program Files/Google/Chrome/Application/chrome.exe")}
PY=$(command -v python3 >/dev/null && python3 -c '' 2>/dev/null && echo python3 || echo python)
site=$(mktemp -d)
cp -r ./*.* js shared games shots voice zoryk garage wash choir stars umbrella paint order hide nanny flower rocket garland cards puzzle tidy dress tales rainbow album ark bible piano sorter words trace sums fishing tests "$site" && "$PY" inline.py > "$site/index.html" && "$PY" inline.py kitty.html > "$site/kitty.html" || exit 1
for f in zoryk garage wash choir stars umbrella paint order hide nanny flower rocket garland cards puzzle tidy dress tales rainbow album ark bible piano sorter words trace sums fishing; do "$PY" inline.py $f/index.html > "$site/$f/index.html" || exit 1; done
# the usual "python -m http.server" keeps only 5 connections waiting: four browsers at once got refused
"$PY" -c 'import sys, functools, http.server as h
h.ThreadingHTTPServer.request_queue_size = 128
h.ThreadingHTTPServer(("127.0.0.1", 8124), functools.partial(h.SimpleHTTPRequestHandler, directory=sys.argv[1])).serve_forever()' "$site" >/dev/null 2>&1 & server=$!
profile=$(mktemp -d)
trap 'kill $server; rm -rf "$profile" "$site"' EXIT
curl -s --retry 20 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:8124/
# five parts at the same time, each in its own browser; its clock runs ahead while a page waits for a file, so the real limit is timeout
part() { timeout 200 "$CHROME" --headless=new --no-first-run --user-data-dir="$profile/$1" --window-size=800,900 --virtual-time-budget=1000000000 --dump-dom "http://127.0.0.1:8124/tests/test.html#$1" 2>/dev/null | sed -n '/<pre/,/<\/pre>/p' > "$profile/$1.txt"; }
part 1 & a=$!
part 2 & b=$!
part 3 & c=$!
part 4 & d=$!
part 5 & wait $a $b $c $d $!
out=$(cat "$profile"/[12345].txt)
grep -v '^RESULT' <<<"$out"
[ "$(grep -c 'RESULT: ALL PASSED' <<<"$out")" = 5 ] && echo "RESULT: ALL PASSED" || { echo "RESULT: FAILED"; exit 1; }
