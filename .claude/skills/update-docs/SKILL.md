---
name: update-docs
description: Bring every .md file up to date with the project - README, AGENTS, CHANGELOG and the skills - changing only what is wrong. Use after adding, renaming, hiding or removing a game, file, test or rule, before publishing, or when asked to update, check or refresh the documentation.
---

# Update the .md files

Change only what is out of date. If everything is right, say so and change nothing.

## 1. What can be counted

```
python tests/docs.py
```

It compares the number of games, the lists of games, folders and skills, file names and links with the project. After a test run, give it the number of passed tests too: `python tests/docs.py 718`. GitHub runs it before publishing.

## 2. What has to be read

See what changed since the .md files were last touched, saved or not:

```
git diff --stat "$(git log -1 --format=%h -- README.md AGENTS.md CHANGELOG.md)"
```

Then read the files that speak about it:

| File | For whom | What to look for |
|---|---|---|
| `README.md` | parents, then developers | the table of games, what parents get, how to start and test, pictures that show an old look |
| `AGENTS.md` | AI agents | rules, the table of paths, code habits. Short: every session reads it |
| `CHANGELOG.md` | the owner | what the player notices, in plain words, in the section where it belongs. Correct an old line instead of adding a second one that contradicts it |
| `.claude/skills/*/SKILL.md` | AI agents | commands that still work, names of functions, sizes and times |
| `CLAUDE.md` | AI agents | only points to `AGENTS.md`; leave it |

Search the code for every function, option or command a changed paragraph names. Run commands you are not sure of.

`about.html` is not an .md file, but it repeats facts from the README for parents: check it as well.

## 3. How to write

- README starts in Ukrainian, with short English beside it. The other files are in English.
- Plain words, short sentences, no praise. Say only what was checked.
- `kitty.html` is hidden: name it only where it is already named.
- Keep the wording of rules the owner asked for. Ask before removing one.
- Prefer words to numbers that will change: "small games", not "28 small games".

## 4. Finish

Run `python tests/docs.py` again. Tell the user which files changed and why, and which were already right. A new skill needs `git add -f`: a local rule hides `.claude`.
