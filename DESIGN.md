# Orbital Brutalism

The reasoning behind the system. To build with it, start with the [guide for agents](skills/orbital-brutalism/SKILL.md), which people can read too. What changed between versions is in the changelog.

Tags: **[site]** was taken from zerovector.design. **[new]** was designed for this system, mostly for apps. Values live in `tokens.css`; where this file and that one disagree, `tokens.css` is right and this file has a bug.

## 1. The idea

A screen is a printed object. It has a front, hard edges and one thing to say. Black and white carry everything; a neon appears only when it means something.

Two names, two halves:

- **Brutalism** is the material: flat color, visible frames, heavy type, no blur, no gradient, no rounded corner. The roots are MoMA's typography and the Stendig calendar: if it matters, make it enormous.
- **Orbital** is the subject: a flight in progress. Waypoints on a line, a manifest, a block moving round a tile, square stars. Use it as structure and in small marks. Do not decorate with rockets or planets.

### Two volumes

The same system runs at two volumes. Decide which one you are designing before anything else.

| | **Poster** [site] | **App** [new] |
|---|---|---|
| For | A page someone visits: sites, landing pages, decks, covers | A tool someone sits in all day: chat, lists, boards, dashboards |
| Loudest thing | One title, up to 208px | The one item that needs you |
| Type | Fluid, 16 to 208px | Fixed, 12 to 22px |
| Neon | Whole bands and blocks | Small marks, and one loud chip or button |
| Hard shadow | On framed objects | Only on things that float |
| Between items | Black rules, big gaps | Hairlines, tight rows |

If a page has both (a product site with an app screenshot, an app with an empty first screen), each region picks one volume and keeps it.

### Five rules that make it recognizable

1. **Two grounds.** A surface is white or black. Changing section means cutting from one to the other.
2. **A neon is a word.** Pink is you, green is go, orange is the system, red is stop. Never pick one because it looks good there.
3. **The bar bleeds.** The signature shape is a solid block with type in it that runs off one edge of its container.
4. **Things flip or lift.** Small controls swap ground and ink. Slabs rise off a hard shadow. Nothing fades, glows or bounces.
5. **Three voices.** Figtree names things, Inter explains them, Courier is the machine talking.

## 2. Color

### Grounds and ink

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ob-ground` [site] | `#FFFFFF` | `#000000` | Every page and pane |
| `--ob-ink` [site] | `#000000` | `#FFFFFF` | Titles, frames, the selected block. Text on it: `--ob-on-ink` |
| `--ob-text` | `#000000` [site] | `#E6E6E6` [new] | Reading. Off-white in dark, because pure white glares over hours |
| `--ob-text-2` [site] | `#333333` | `#CCCCCC` | Supporting text |
| `--ob-text-3` [site] | `#666666` | `#999999` | Metadata, placeholders. Nothing may be fainter |
| `--ob-panel` [site] | `#F4F4F4` | `#111111` | Apps: a second pane. Rare |
| `--ob-hover` [new] | `#EBEBEB` | `#1F1F1F` | Apps: the row under the pointer |
| `--ob-line` [new] | `#D4D4D4` | `#2E2E2E` | Apps: between rows |
| `--ob-edge` [new] | `#000000` | `#6E6E6E` | Apps: pane edges and inputs |
| `--ob-frame` [site] | `#000000` | `#FFFFFF` | Buttons, menus, dialogs, framed objects |

Grays are neutral: no warm or cool tint. A poster never uses a gray as a background.

### The five signals

| | Token | Means | Use it for |
|---|---|---|---|
| **Pink** `#FF23FC` [site] | `--ob-pink` | **You.** Your action, your turn, your place | The button that answers something, "needs you", "you are here", sign in, your selection on a canvas, the text cursor |
| **Green** `#00FF80` [site] | `--ob-green` | **Go.** Moving, on, progress, success | Working, a switch that is on, a meter, a poster button on black, a link under the pointer |
| **Orange** `#FFAA00` [site] | `--ob-orange` | **The system.** The machine telling you something | Warnings, notices, slow, the focus ring, Courier subtitles on black, closing bands |
| **Red** `#FF3B14` [new] | `--ob-red` | **Stop.** | Errors, deleting. Nothing else |
| **Blue** `#0095FF` [new] | `--ob-blue` | **Beside.** Off the main thread | A side question and its answer, a helper working in the background. Apps only: a poster has no side thread |

Red and pink are close in brightness (1.2 to 1), so never tell them apart by color alone. Errors always carry the cross and the word.

**What blue is not.** It is not a link, not information, not a selection and not a fifth neon for decoration. If the words go into the main thread, or the work is the main work, there is no blue.

For people with red or green color blindness, blue and pink come close to each other. So blue never works alone: a side box has a header that says where the words go, and a helper has its own mark.

Things that are not one of these five (a category, a person, a project) get no color. Use ink, a label or a face.

### Modes [new]

A mode says how much a tool may do before it asks. It is told apart by **fill, mark and word**, not by a hue, because it is on screen all day and is not news. Orange is the exception: a mode that acts without asking is a warning.

| Mode | Class | Fill | Edge | Text | Mark |
|---|---|---|---|---|---|
| Plan | `ob-mode is-plan` | `--ob-ground` | `--ob-frame` | `--ob-ink` | A list |
| Auto | `ob-mode is-auto` | `--ob-ink` | `--ob-frame` | `--ob-on-ink` | Fast forward |
| Shell command | `ob-mode is-shell` | `--ob-ink` | `--ob-frame` | `--ob-on-ink`, in the code face | `!` |
| Acts without asking | `ob-mode is-system` | `--ob-orange` | `--ob-frame` | `--ob-black` | A triangle |

The word is always printed. The message box changes with it: see Chat in section 7.

### Where a neon may touch text

Measured with the WCAG formula. Small text needs 4.5; shapes and bold text from 24px need 3.

| | Black on it | It on black | It on white | White on it | For small text on white, use |
|---|---|---|---|---|---|
| Pink | 6.9 yes | 6.9 yes | 3.0 shapes, 24px bold | 3.0 24px bold | `--ob-pink-ink` `#A800A5` 6.5 |
| Green | 15.6 yes | 15.6 yes | 1.3 **never** | 1.3 **never** | `--ob-green-ink` `#007A3D` 5.5 |
| Orange | 11.0 yes | 11.0 yes | 1.9 **never** | 1.9 **never** | `--ob-orange-ink` `#8A5A00` 5.9 |
| Red | 5.9 yes | 5.9 yes | 3.6 shapes, 24px bold | 3.6 24px bold | `--ob-red-ink` `#C92200` 5.7 |
| Blue | 6.7 yes | 6.7 yes | 3.1 shapes, 24px bold | 3.1 24px bold | `--ob-blue-ink` `#0062A8` 6.3 |

In practice:

- **On white, a neon is a block or a shadow, not lettering.** To give a label a neon voice, put it in a black chip.
- **On a neon, text is black.** The site sets white on pink; that is large-type-only here.
- **On black, all five can be lettering.**
- **An edge in blue is `--ob-blue-ink`.** Blue itself is 3.1 to 1 on white, and drops under 3 on a gray pane.
- The `-ink` colors are for apps, for words like "2 failed" inside running text. A poster uses the chip instead.
- The `-wash` colors go behind running text only: diff lines, a notice with a paragraph in it.

## 3. Type

| Voice | Face | Weight | Says |
|---|---|---|---|
| **Name** | Figtree | 700 | Titles, buttons, labels, people, numbers that matter |
| **Explain** | Inter | 400; 500 to 600 for emphasis | Everything you read |
| **System** | Courier Prime | 700 | What the machine says or did: subtitles, times, tool calls, hints |
| **Code** [new] | JetBrains Mono | 400, 700 | Code, diffs, terminals. Not for labels |

### Poster sizes [site]

| Role | Token | Size | Line height | Tracking |
|---|---|---|---|---|
| Billboard, one per site | `--ob-poster-max` | 83 to 208px | 0.85 | -0.05em |
| Hero | `--ob-poster-hero` | 64 to 160px | 0.95 | -0.04em |
| Page title | `--ob-poster-page` | 48 to 96px | 0.95 | -0.04em |
| Section title | `--ob-poster-section` | 28 to 44px | 1.1 | -0.03em |
| Callout | `--ob-poster-callout` | 20 to 28px | 1.3 | -0.01em |
| Body | `--ob-poster-body` | 16px, 720px wide at most | 1.7 | 0 |

Fluid type never grows past 2.5 times its smallest size. Past that, browser zoom can fail to double the text (WCAG 1.4.4).

### App sizes [new]

Sizes are written in rem, so they follow the text size a reader sets in the browser. The pixels here are at the default of 16.

| Role | Token | Size |
|---|---|---|
| Screen title | `--ob-text-xl` | 22px Figtree 700 |
| Panel title, dialog title | `--ob-text-lg` | 18px Figtree 700 |
| Reading: chat, notes | `--ob-text-body` | 15px Inter, line height 1.6, 68 characters at most. 16px on a phone |
| Controls, list rows | `--ob-text-md` | 14px. 15px on a phone |
| Metadata, menus, tool calls | `--ob-text-sm` | 13px |
| Times, counts, hints | `--ob-text-xs` | 12px. Nothing is smaller |
| One number that matters | `--ob-text-figure` | 40px Figtree 700 |

On a phone every text field is at least 16px, or iOS zooms the page.

### Setting it

- Sentence case. One billboard title per site may be in capitals; nothing else is.
- Tighten big type, leave small type alone. Never add letter-spacing.
- Hierarchy comes from size, then weight, then ink. Not from gray, and not from a neon.
- Numbers in columns: `font-variant-numeric: tabular-nums`.
- No italics for emphasis; use weight.

### Fonts and licenses

The four faces in `fonts/` are under the SIL Open Font License, so they can be copied into any project, public or private.

Courier Prime replaces plain Courier so that Windows and Android show the same face as a Mac.

## 4. Space, frames, depth

**Space.** Multiples of 4: 4, 8, 12, 16, 24, 32, 48, 64, 96. Poster page 1100px wide; sections 48 to 80px top and bottom. Apps use 8 to 16 inside a pane and 24 between groups.

**Rows and controls [new].** 28px tight, 36px normal, 48px on touch.

**Frames.** 2px for a framed object on a poster, a dialog and a poster button. 1px for app controls, panes, menus and rows. In a long app list use `--ob-line`; a black rule under every row turns the list into a grille.

**Corners.** Zero, including avatars, switches, badges and scrollbars. (The site's round Start button stays the site's own exception.)

**Depth.** There is one shadow: `4px 4px 0`, no blur, in ink. Lifted, it is `6px 6px 0`. On black the shadow is white. A poster object may use a neon shadow, one per view.

In an app **only what floats has a shadow**: menu, dialog, toast, floating toolbar, the thing being dragged. Then the shadow always means "this is on top". Panes, cards and rows are flat.

## 5. Motion

- **Flip:** ground and ink swap. 150ms, `--ob-ease`. For buttons, menu items, nav items.
- **Lift:** `translate(-2px, -2px)` and the shadow grows from 4 to 6px. For poster slabs and cards that are links. Pressed, a slab moves `4px 4px` and the shadow goes: it lands.
- **Orbit [new]:** the working mark. Four hard steps in 1.6 seconds, no easing.
- Rows do not move. They only change ground.
- No fades, springs, blurs, parallax or skeleton shimmer.
- `prefers-reduced-motion` stops all of it, and so does `data-ob-motion="still"`, for a switch in your own settings. Every state must still read when nothing moves.

## 6. Poster parts [site]

- **The bar.** A black block, white Figtree, running off the left edge, with about 100px of black before the first letter. Or off the right edge, mirrored. Stacked orange bars off the right edge make a menu.
- **The band.** A full-width section in one flat color. White and black alternate; one or two per page may be a full neon with black text. Section titles on black are green.
- **Subtitle.** One Courier line under a title. Ink on white, orange on black.
- **The slab.** The one big button: black with a green shadow on white, green with a white shadow on black.
- **Chip.** A small black block with neon lettering. Marks a kind or a status.
- **Ledger and manifest.** A 2px frame, an optional black head with a green title, black rules between rows, name on the left and amount on the right. Use it wherever a site would reach for a feature grid.
- **The rail.** A 2px line with square waypoints that runs off the edge. The current stop is a filled pink square. For steps and timelines, only when the order is real.
- **Meter.** A 2px frame with a flat green fill that ends in an ink edge. The edge is what marks the value on white.
- **Stars.** 2px and 4px squares, white with a few pink and green, on black only, and never behind words.

## 7. Apps [new]

The site has no answer for most of this section. It was designed for tools people work in all day, many of them alongside agents.

### Volume

An app is quiet until something needs the person. Rank every signal:

1. **Loud:** a neon block with black text. Only for "needs you", and for the button that answers it.
2. **Spoken:** a black chip with neon lettering, or a colored word. A fact worth noticing.
3. **Quiet:** a 12px mark, or text in `--ob-text-3`. Everything else.

If a screen has more than one kind of loud thing on it, one of them is wrong.

### State

Each state has its own shape, so it reads in grayscale, in a screenshot and for color-blind eyes. 12px, beside the name, always with a text label for screen readers.

| State | Mark | Color | Also |
|---|---|---|---|
| **Working** | A small block stepping round the corners of a tile | Green on black | Nothing louder. Working is normal |
| **Needs you** | Diamond | Pink, ink outline | The loud chip, and it sorts to the top |
| **Error** | Cross | Red | The reason, in words, where it happened |
| **Done** | Solid square | Ink | Goes quiet once seen |
| **Idle** | Hollow square | `--ob-text-3` | |
| **Offline** | Flat line | `--ob-text-3` | |
| **Helper** | Two stepped squares | `--ob-blue-ink` | Working in the background, beside the main work |
| **Stalled** | Triangle | `--ob-orange-ink` | What it is waiting for, in words |

These are not states of the work, and they combine with the marks:

- **Selected:** the whole block flips to ink. Marks inside it flip too. Never a tint, never a colored side stripe.
- **Hover:** `--ob-hover`. It must look weaker than selected.
- **Focus:** a 2px orange ring with a 2px ink ring outside it. Orange alone is too faint on white. In packed rows (lists, menus, tabs) the ring sits inside, so the next row cannot cover it.
- **Unread:** the name is 700. Read is 500.
- **Disabled:** a dashed frame and `--ob-text-3`. Not a lower opacity. A button that is off for now uses `aria-disabled` and says why beside it, so it can still be found with the keyboard.

### Layout

- **Sidebar:** black in both themes (`data-ob="dark"` on it). The selected row is a white block that runs into the edge of the content, so the sidebar's bar bleeds.
- **Pane header:** the title sits in an ink block flush with the top left corner. Actions are on the right.
- **Panes** meet at a 1px edge. No gaps, no floating cards, no shadow.
- **Lists:** group by what needs doing (needs you, working, quiet), not by kind. Two lines per row at most.
- **Tables:** 2px rule under the head, hairlines between rows, numbers right-aligned.

### Controls

- **Primary button:** ink. One per view. Under the pointer it goes green.
- **Pink button:** only when something is waiting on the person: Approve, Merge it, Answer. If nothing is waiting, there is no pink button.
- **Plain button:** ground with a 1px frame. **Quiet button:** no frame. **Delete:** red word and frame, fills red under the pointer.
- **Options** that exclude each other: a joined row, the chosen one flipped to ink.
- **Checkbox:** a 2px square frame. On, it flips to black with a green tick; a dash means some but not all. Green on its own is 1.3 to 1 on white, too faint to be the only sign. **Switch:** a square block in a square track; on is a green block on black.
- **Input:** 1px edge, label above in Figtree 13px. Invalid is a 2px red frame, plus the cross and a sentence that says how to fix it.

### Chat

The three voices do the work, so there are no bubbles:

- **The person's words** sit in a 1px frame, to the right.
- **The agent's words** are plain text on the ground, to the left, 68 characters wide.
- **The system's words** (tool calls, times, "read 6 files") are one-line Courier rows with a state mark. Details open below.
- **Code** is a black block. **Diffs** use the green and red washes with + and - signs.
- **A question** ends with its answers as buttons, the likely one pink.
- **The composer** is a 1px frame with Send flush in the corner. Focus thickens the frame.
- **Where the words go is never a guess.** A side question gets a blue frame, a blue wash, a solid blue header that says so, and a blue button that says Ask. A shell command flips the whole box to ink and types in the code face. Both headers are the field's real label.
- **A side answer** sits in a blue frame on the wash, under a chip that says Side question, so it is never mistaken for the thread.
- **A helper in the background** has the stepped mark, two blocks with one moving out from the other. When it finishes it takes the done mark, if it fails, the cross, and if it stalls, the triangle.

### Floating things

- **Menu:** 1px frame, shadow, items flip to ink. Delete goes last, above it a rule, in red.
- **Dialog:** 2px frame, lifted shadow. The title is the question; the buttons are verbs that answer it ("Close session", "Keep it open").
- **Toast:** one line and one button. No timer: it stays until it is dismissed, three at most, and it never takes focus. **Notice:** an orange block for a sentence, a wash for a paragraph.
- **Tooltip:** ink block, no shadow.

### Canvas

- Ground white or black, with a grid of 2px square dots in `--ob-line`.
- **The board's content belongs to the person.** The system styles the tools and the defaults. It never recolors their notes or an imported board.
- Default notes: orange, green, pink, white, black. Black text on all but black.
- **Areas** are a 2px ink frame, with the title in an ink block in the top left corner.
- **Connectors** are 2px, right-angled, with a square at the end.
- **Selected:** a 2px pink frame 4px outside the object, with white square handles edged in black. This is the one place selection is not a flip, because the object's own color has to stay visible.
- **An agent on the board** is a green pointer and a black chip with its name and state mark.
- Toolbars float, so they have the shadow. The active tool flips to ink.

### Phone

- One pane at a time. The header keeps the ink title block.
- Rows at least 48px, reading 16px, fields 16px or more.
- The composer and the answer buttons stay in reach of the thumb. Hints about keys go away.
- Hover does not exist: anything it shows needs another way in.

### Light and dark

Both are first class, and neither is a filter over the other. Set `data-ob` on `<html>`. In dark, frames of floating things and shadows are white, pane edges drop to gray, and reading text is off-white. The neons do not change.

There is a third setting, more contrast: `data-ob-contrast="more"`, or `prefers-contrast: more` on the device. Grays go, hairlines turn to ink and the `-ink` colors reach 7 to 1.

## 8. Words

Plain and direct. The system says what happened, then what to do. Buttons are verbs. No exclamation marks. Flight language belongs on a poster (manifest, now boarding); in an app, a session is a session.

## 9. Accessibility

Built to WCAG 2.2 AA. We say "built to", never "conforms": nobody outside has audited it, and no screen reader or disabled tester has been through it yet.

**The system does this:**

- Every text token is at least 4.5 to 1 on every ground it is meant for, in both themes.
- State is a shape and a word first, and a color last.
- `orbital.js` adds the keys and focus for menus, tabs, toolbars, tooltips, dialogs, toasts and sortable tables, following the [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/). The markup for each part is in [parts](skills/orbital-brutalism/references/parts.md).
- Targets are 24px at the very least and 48px under a finger.
- In Windows contrast themes the reader's colors replace ours, and anything said with a fill or a shadow is said again with a border or the highlight color.

**You still do this:**

- Write names that make sense by themselves, and errors that say how to fix the problem.
- Keep headings in order and put things on the page in the order they are read.
- Give anything that can be dragged a way to be moved without dragging.
- Give a canvas a list view beside it. A board has no text version of its own.

## 10. Check your work

- Squint. Is there exactly one loud thing?
- Turn it gray. Can you still tell working, needs you and error apart?
- Is any neon lettering sitting on white? Any white lettering on a neon under 24px?
- Can you say what each neon on the screen *means*?
- In an app: does anything that does not float have a shadow?
- Is there a corner, a blur, a gradient, an opacity fade or a spaced-out label? Remove it.
- Tab through it. Do you always know where you are, on white and on black?

Drift to watch for: pastel tints as decoration, cards inside cards, a colored stripe down one side of a box, numbered section labels, small monospaced labels above every heading, pill buttons, green text on black used as a hacker costume.
