# Orbital Brutalism

**Building something with this system?** Read [skills/orbital-brutalism/SKILL.md](skills/orbital-brutalism/SKILL.md) and stop there. The rest of this file is for changing the system itself.

## Where things are

| Change this | To change |
|---|---|
| `tokens.css` | A color, size or timing |
| `components.css` | How a part looks |
| `orbital.js` | Keys and focus |
| `index.html` | The public page, which is also the source of the parts reference |
| `skills/orbital-brutalism/SKILL.md`, `references/patterns.md` | What agents are told |
| `DESIGN.md` | The reasoning |

`orbital.css`, `tokens.json`, `llms.txt`, `references/parts.md` and `references/design.md` are built. Never edit them: run `npm run build`.

## Rules

- Work on a branch. GitHub Pages publishes `main`, so a merge is a release of the page.
- **Names are a promise.** Within a major version, never rename or remove a class, token, attribute or file. Add beside it.
- No dependencies, in the package or in the build.
- A new color, size or shape needs a reason in `DESIGN.md`.
- A part is done when it works with the keyboard alone, has a name, role and state, survives forced colors and 200% text, and is on the page.
- Write "built to WCAG 2.2 AA", never "conforms". List what has not been tested.

## Before you finish

1. `npm run build`, then `npm test`.
2. `npm start`, open the page, and press **Run the checks** in both themes and at a phone's width.
3. Press Tab through what you changed.

## Release

1. Set the version in `package.json`, `.claude-plugin/plugin.json`, `orbital.js` and `index.html`, and add it to `CHANGELOG.md`. The build fails if they disagree.
2. After the merge, tag it `v1.2.3` and push the tag. The one-line include follows the newest `1.x` tag.
