---
name: orbital-brutalism
description: Build or restyle UI with the Orbital Brutalism design system (black, white, three neons, no corners, accessible parts). Use when a project loads orbital.css or orbital.js, uses ob- classes or --ob- tokens, depends on the orbital-brutalism package, or when someone asks for Orbital Brutalism or the Zero Vector look.
license: MIT
---

# Orbital Brutalism

A screen is a printed object: hard edges, heavy type, one thing to say. Black and white carry everything. A neon appears only when it means something.

## 1. Include it

If the project already loads it, use what is there. Otherwise pick one.

**A page with no build step.** One line in the `<head>`. It brings the styles, the fonts, and the keyboard behavior:

```html
<script src="https://cdn.jsdelivr.net/gh/erikaflowers/orbital-brutalism@1/orbital.js"></script>
```

`@1` follows new 1.x versions. Pin a full version, such as `@1.0.0`, for something that must never change. An older browser (Safari before 18.2, Firefox before 162) may show the page unstyled for a moment on a first visit. To avoid that, load `orbital.css` from the same place with a `<link>` first.

**A project with a bundler** (Vite, webpack):

```bash
npm install github:erikaflowers/orbital-brutalism#semver:^1.0.0
```

```js
import 'orbital-brutalism'
```

A plain page in a project that has the package can load `node_modules/orbital-brutalism/orbital.js` by path. With server rendering, import `orbital-brutalism/css` in the root layout and `orbital-brutalism/js` in a client component.

**A site that hosts its own files:** `npx github:erikaflowers/orbital-brutalism copy public/orbital`

**A page that must be one file** (an artifact, an email attachment, offline): `npx github:erikaflowers/orbital-brutalism inline` prints one stylesheet, about 400 KB, with the fonts inside it. Put `orbital.js` in a `<script>`.

Then set up the page:

```html
<html lang="en" data-ob="auto">
<body class="ob">
  <a class="ob-skip" href="#main">Skip to the content</a>
  <main id="main">…</main>
</body>
```

`class="ob"` is required: it sets the reading font and draws the focus ring. `data-ob` is `light`, `dark` or `auto`, and it also works on any element, so a black band in a white page is `<section data-ob="dark">`. Switches in your own settings: `data-ob-contrast="more"` and `data-ob-motion="still"` on `<html>`. The device's settings are followed without them.

## 2. Pick a volume

| | Poster | App |
|---|---|---|
| For | A page someone visits | A tool someone sits in all day |
| Loudest thing | One huge title | The one item that needs the person |
| Neon | Whole bands and blocks | Small marks, and one loud chip or button |
| Hard shadow | On framed objects | Only on things that float |
| Start from | [assets/poster.html](assets/poster.html) | [assets/app.html](assets/app.html) |

## 3. The rules

1. **Two grounds.** A surface is white or black. A new section cuts from one to the other. Grays are for app lists and panes only.
2. **A neon is a word.** Pink is *you*: your action, your turn. Green is *go*: working, on, success. Orange is *the system* talking. Red is *stop*: errors and deleting. Blue is *beside*, in apps only: a side question, its answer, a helper in the background. Never use it for links or information. A category or a person gets no color, and a mode is told apart by `ob-mode`.
3. **No neon lettering on white, and no white lettering on a neon.** On white use a black chip, or the `--ob-*-ink` token. On a neon, text is black.
4. **No corners, blur, gradients, fades or glows.** One shadow, hard: `--ob-shadow`.
5. **Things flip or lift.** Small controls swap ground and ink. Selected is a full flip to ink, never a tint or a side stripe.
6. **Three voices.** Figtree names things, Inter explains them, Courier (`.ob-system`, `.ob-meta`) is the machine talking.
7. **Sentence case.** No added letter-spacing, no italics, no small labels above headings, no numbered sections.
8. **State has a shape and a word** before it has a color.
9. **Use the class or the token.** Do not write a hex value, and do not invent an `ob-` name. If something is missing, build it from tokens under your own class name.

## 4. The classes

| Part | Classes |
|---|---|
| Titles | On a poster: `ob-hero` `ob-page-title` `ob-section-title` `ob-callout`. **In an app only `ob-title`** (18px), with `is-screen` (22px) on the `h1` |
| Text | `ob-read` `ob-system` `ob-meta` `ob-link` `ob-kbd` `ob-code` `ob-sr` (screen readers only) `ob-skip` |
| Button | `ob-btn` + `is-primary` (one per view), `is-you` (something waits on the person), `is-stop`, `is-side` (sends a side question), `is-quiet`, `is-icon`, `is-tight`. On posters: `ob-slab` |
| Fields | `ob-label` `ob-field` `ob-help` (+ `is-stop` for an error) `ob-choice` `ob-check` `ob-switch` `ob-options` `ob-fieldset` |
| Status | `ob-state` + `is-working` `is-you` `is-stop` `is-done` `is-idle` `is-off` `is-helper` `is-system`. `ob-chip` + `is-you` `is-go` `is-system` `is-side` `is-plain` `is-loud`. `ob-notice` + `is-go` `is-stop` `is-side` `is-long`. `ob-mode` + `is-plan` `is-auto` `is-shell` `is-system`. `ob-meter` |
| Frames | `ob-card` (+ `is-up`) `ob-ledger` `ob-ledger-head` `ob-ledger-row` `ob-bar` `ob-rail` |
| Lists | `ob-row` (+ `is-read`) `ob-table` (in an `ob-scroll`) `ob-tabs` `ob-more` |
| Floating | `ob-pop` `ob-menu` `ob-tip` `ob-dialog` `ob-dialog-head` `ob-dialog-body` `ob-dialog-foot` `ob-toast` `ob-toasts` `ob-toolbar` |
| Chat | `ob-chat` `ob-said` (+ `is-you` `is-side`) `ob-tool` `ob-composer` (+ `is-side` `is-shell`) `ob-composer-to` `ob-diff` |
| Canvas | `ob-canvas` `ob-note` `ob-picked` |

The marks mean: `is-working` in progress, `is-you` waiting on the person, `is-stop` failed, `is-done` finished or active, `is-idle` not started or invited, `is-off` unreachable or inactive, `is-helper` a helper working in the background, `is-system` slow or stalled. Print the word beside the mark when it is not obvious.

Tokens you will use most: `--ob-ground` `--ob-ink` `--ob-on-ink` `--ob-text` `--ob-text-2` `--ob-text-3` `--ob-frame` `--ob-edge` `--ob-line` `--ob-hover`, the signals `--ob-pink` `--ob-green` `--ob-orange` `--ob-red` `--ob-blue` and each one's `-ink` and `-wash`, `--ob-space-1` to `--ob-space-9`, `--ob-page`, `--ob-measure`.

**Never write a part from memory.** Copy its markup from [references/parts.md](references/parts.md) (button, checkbox, field, tabs, menu, dialog, toast, tooltip, state, message box and modes, meter, disclosure, table) or [references/patterns.md](references/patterns.md) (settings and forms, posters, lists, chat, canvas, React, Tailwind). The roles and `aria-` attributes are part of the part.

## 5. What you still have to do

`orbital.js` brings the keys and focus, and one function: `OB.toast('Branch pushed')`, for a result someone asked for. Put `<div class="ob-toasts" role="status" aria-label="Messages"></div>` at the end of the page, empty, so that screen readers hear the first one.

It cannot write your words or your structure.

- One `h1`, then headings in order. Real landmarks: `header`, `nav`, `main`, `footer`.
- Every control has a name that makes sense by itself. An icon button needs a tooltip that names it.
- `<button>` does something here. `<a href>` goes somewhere.
- An error says how to fix the problem, sits beside the field, and is tied to it with `aria-describedby`.
- A state mark needs `role="img"` and an `aria-label`, or `aria-hidden="true"` when the word is next to it.
- Anything that can be dragged can also be moved without dragging.
- A disabled button uses `aria-disabled="true"` and says why.
- Words: plain and direct. Say what happened, then what to do. Buttons are verbs. No exclamation marks.

## 6. Check your work

```bash
npx github:erikaflowers/orbital-brutalism check src
```

If the package is installed, `npx orbital-brutalism check src` is enough. It finds names that do not exist, rounded corners, soft shadows, gradients, removed focus rings and stray colors. Fix the errors, and fix the warnings or be able to say why not. A comment with `orbital-ignore` skips a line.

It only reads code. Then look at the page:

- Squint. Is there exactly one loud thing? Can you say what each neon means?
- Press Tab all the way through. Do you always know where you are?
- Look at it in light and dark, at 320px wide, and with text at 200%.

If you could not do one of these, say so when you report back.

## 7. Read more, only when you need it

- [references/parts.md](references/parts.md): before you use any interactive part
- [references/patterns.md](references/patterns.md): before you build a form, a settings page, a poster, a list, a chat or a canvas, or use React or Tailwind
- [references/design.md](references/design.md): when these rules do not answer a design question
