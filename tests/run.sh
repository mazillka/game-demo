#!/usr/bin/env bash
# Joins the game into one page, as it is published, and runs tests/test.html on it in headless Chrome. Set CHROME if Chrome is somewhere else.
cd "$(dirname "$0")/.." || exit 1
CHROME=${CHROME:-$(command -v google-chrome || echo "/c/Program Files/Google/Chrome/Application/chrome.exe")}
PY=$(command -v python3 >/dev/null && python3 -c '' 2>/dev/null && echo python3 || echo python)
site=$(mktemp -d)
cp -r ./*.* js shared games shots voice zoryk garage wash choir stars umbrella paint order hide nanny flower rocket garland cards puzzle tidy dress tales rainbow album ark bible piano sorter tests "$site" && "$PY" inline.py > "$site/index.html" && "$PY" inline.py kitty.html > "$site/kitty.html" || exit 1
for f in zoryk garage wash choir stars umbrella paint order hide nanny flower rocket garland cards puzzle tidy dress tales rainbow album ark bible piano sorter; do "$PY" inline.py $f/index.html > "$site/$f/index.html" || exit 1; done
"$PY" -m http.server 8124 --bind 127.0.0.1 --directory "$site" >/dev/null 2>&1 & server=$!
profile=$(mktemp -d)
trap 'kill $server; rm -rf "$profile" "$site"' EXIT
curl -s --retry 20 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:8124/
# four parts at the same time, each in its own browser; its clock runs ahead while a page waits for a file, so the real limit is timeout
part() { timeout 200 "$CHROME" --headless=new --no-first-run --user-data-dir="$profile/$1" --window-size=800,900 --virtual-time-budget=1000000000 --dump-dom "http://127.0.0.1:8124/tests/test.html#$1" 2>/dev/null | sed -n '/<pre/,/<\/pre>/p' > "$profile/$1.txt"; }
part 1 & a=$!
part 2 & b=$!
part 3 & c=$!
part 4 & wait $a $b $c $!
out=$(cat "$profile"/[1234].txt)
grep -v '^RESULT' <<<"$out"
[ "$(grep -c 'RESULT: ALL PASSED' <<<"$out")" = 4 ] && echo "RESULT: ALL PASSED" || { echo "RESULT: FAILED"; exit 1; }
