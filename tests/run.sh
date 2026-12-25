#!/usr/bin/env bash
# Runs tests/test.html in headless Chrome. Set CHROME if Chrome is somewhere else.
cd "$(dirname "$0")/.." || exit 1
CHROME=${CHROME:-$(command -v google-chrome || echo "/c/Program Files/Google/Chrome/Application/chrome.exe")}
PY=$(command -v python3 >/dev/null && python3 -c '' 2>/dev/null && echo python3 || echo python)
"$PY" -m http.server 8124 --bind 127.0.0.1 >/dev/null 2>&1 & server=$!
profile=$(mktemp -d)
trap 'kill $server; rm -rf "$profile"' EXIT
curl -s --retry 20 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:8124/
out=$("$CHROME" --headless=new --no-first-run --user-data-dir="$profile" --window-size=800,900 --virtual-time-budget=180000 --dump-dom http://127.0.0.1:8124/tests/test.html 2>/dev/null | sed -n '/<pre/,/<\/pre>/p')
echo "$out"
grep -q 'RESULT: ALL PASSED' <<<"$out"
