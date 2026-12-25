---
name: separate-commits
description: Save uncommitted work as several small commits, one reason each, in an order where the tests pass at every step. Use when asked for separate, split or logical commits, or when the working tree holds more than one feature or fix.
---

# Separate commits

One commit is one thing a parent or a developer could name: a new game, a fix, a skill. Asking for commits is not asking to publish: pushing to `main` updates the live site, so follow `publish-game` for that.

## 1. Look

`git status --short`, `git diff --stat` and `git log --oneline -10`. Leave out files you did not change and cannot explain, and tell the user about them. New files in `.claude/` may be ignored by the user's own Git settings; `git status --ignored .claude` shows them, `git add -f <file>` adds them.

## 2. Group and order

1. Shared code that others need (`shared/`), with its tests.
2. Each new game alone, with everything that connects it: its folder, `index.html`, `games/games.js`, `sw.js`, `tests/run.sh`, `tests/test.html`, `.github/workflows/test.yml`, `README.md`, `AGENTS.md`, `CHANGELOG.md`. A game missing from one of these lists breaks the tests or does not work offline.
3. Fixes: one problem per commit, with its test.
4. Skills and notes for agents.

Do not split a change so finely that a commit does not work alone. If two changes share the same lines, keep them together and name both in the message.

## 3. Commit

Several groups usually touch the same file. `git add -p` needs a keyboard, so stage parts with a patch kept outside the repository:

```bash
git diff -U0 -- games/games.js > "$TMP/part.patch"   # delete the hunks that belong to other commits
git apply --cached --unidiff-zero "$TMP/part.patch"
git diff --cached --stat                              # only this group?
git commit -m "Add the jigsaw game"
```

Subject: starts with a verb, says what players or developers get, under 72 characters. Add the attribution line the session asks for.

## 4. Check

- Test the commits as they will be, not the working folder: `git worktree add "$TMP/step" <commit>`, run `bash tests/run.sh` there, then `git worktree remove "$TMP/step"`. One test run at a time. Checking the last commit is a must; check the earlier ones when files were split.
- `git status --short` must be empty, apart from files you left out on purpose.
- Do not rewrite commits that are already pushed.

Finish with the list of commits, and say which of them were tested.
