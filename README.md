# Orbital Brutalism

Black, white and three neons that each have a job. A design system for posters and for tools, with the accessibility built in, made to be used by people and by coding agents.

**[See it](https://erikaflowers.github.io/orbital-brutalism/)**. Turn on X-ray to see the half you cannot see.

## Use it

One line in the `<head>`. It brings the styles, the fonts and the keyboard behavior:

```html
<script src="https://cdn.jsdelivr.net/gh/erikaflowers/orbital-brutalism@1/orbital.js"></script>
```

Then put `class="ob"` on `<body>`, and `data-ob="light"`, `"dark"` or `"auto"` on `<html>`.

With a bundler:

```bash
npm install github:erikaflowers/orbital-brutalism#semver:^1.0.0
```

```js
import 'orbital-brutalism'
```

To host the files yourself: `npx github:erikaflowers/orbital-brutalism copy public/orbital`

## Use it with an agent

Tell the agents in a project about it. This adds a short note to the project's `AGENTS.md` or `CLAUDE.md`:

```bash
npx github:erikaflowers/orbital-brutalism init
```

Or paste this into any agent:

```
Use the Orbital Brutalism design system. Read https://erikaflowers.github.io/orbital-brutalism/llms.txt first.
```

In Claude Code you can install it once for every project:

```
/plugin marketplace add erikaflowers/orbital-brutalism
/plugin install orbital-brutalism@orbital-brutalism
```

Agents get [a guide](skills/orbital-brutalism/SKILL.md), copyable [parts](skills/orbital-brutalism/references/parts.md) and [patterns](skills/orbital-brutalism/references/patterns.md), two [pages to start from](skills/orbital-brutalism/assets), and a check that catches made-up class names, rounded corners, soft shadows and stray colors:

```bash
npx github:erikaflowers/orbital-brutalism check src
```

## What is in it

| File | What it is |
|---|---|
| `orbital.css` | Everything visual in one file. Fonts are beside it in `fonts/` |
| `orbital.js` | Keys and focus for menus, tabs, toolbars, tooltips, dialogs, toasts and sorting |
| `tokens.css`, `tokens.json` | The colors, sizes and timings alone, for CSS and for design tools |
| `adapters/` | Tailwind CSS 4 and shadcn/ui |
| `DESIGN.md` | The reasoning |

No dependencies and no build step.

## What you can count on

Within version 1, no class, token, attribute or file named in the guide is renamed or removed. Pin a full version, such as `@1.0.0`, and nothing changes at all. See the [changelog](CHANGELOG.md).

It is built to WCAG 2.2 AA. It has not been audited by anyone outside, or tested yet with a screen reader or by disabled people. [What has been tested, and what has not](https://erikaflowers.github.io/orbital-brutalism/#checks).

## Change it

See [AGENTS.md](AGENTS.md). It is written for people too.

## License

[MIT](LICENSE). The fonts are under the [SIL Open Font License](fonts/licenses): Figtree, Inter, Courier Prime and JetBrains Mono.
