---
name: publish-game
description: Publish the game to its live page and confirm that players really get the new version. Use when asked to publish, release or push the game.
---

# Publish the game

Pushing to `main` publishes to https://mazillka.github.io/kids-games/, so push only when the user asked to publish.

1. Use the `check-game` skill. Do not go on if a test fails.
2. Update `CHANGELOG.md`: the feature in plain words, and the number of tests (`grep -c '^ok'` on the test output). The skill `update-docs` checks the other .md files.
3. Commit and push to `main`.
4. Wait for GitHub to test and publish:

   ```
   gh run watch "$(gh run list --limit 1 --commit "$(git rev-parse HEAD)" --json databaseId -q '.[0].databaseId')" --exit-status
   ```

   If a test fails there, players keep the previous version.
5. Compare the live page with the source. No output means they match:

   ```
   curl -s "https://mazillka.github.io/kids-games/?c=$RANDOM" | tr -d '\r' | cmp - <(python inline.py | tr -d '\r')
   ```
   Do the same for `kitty.html` and every game folder: `…/zoryk/` against `python inline.py zoryk/index.html`. `sw.js` on the site ends with the commit id: that line makes phones refresh the offline copy.
6. Open the live page in a fresh browser profile, start a level, and check for errors. A browser that has visited before may show the previous version once, because the game works offline.

Tell the user what was not checked. The tests do not cover a real phone, a real microphone or an iPhone.
