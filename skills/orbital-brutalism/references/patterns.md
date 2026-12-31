# Patterns

Larger things made from the parts. Two whole pages to start from: [assets/poster.html](../assets/poster.html) and [assets/app.html](../assets/app.html).

- [Forms and settings](#forms-and-settings)
- [Posters](#posters)
- [Lists that show state](#lists-that-show-state)
- [Chat](#chat)
- [Canvas](#canvas)
- [React and other frameworks](#react-and-other-frameworks)
- [Tailwind and shadcn/ui](#tailwind-and-shadcnui)
- [Next to styles you already have](#next-to-styles-you-already-have)

## Forms and settings

An app screen: `h1` is `class="ob-title is-screen"`, each group's heading is `class="ob-title"`. One primary button per form. A switch takes effect at once, so it needs no Save button; if saving fails, switch it back and say so in a notice beside it. The system has no layout classes, so bring your own:

```css
main { max-width: 760px; margin: 0 auto; padding: 32px 24px 64px; }
.group { margin-top: var(--ob-space-7); }          /* between groups */
.group > * + * { margin-top: var(--ob-space-4); }  /* between fields */
.switches { display: grid; justify-items: start; gap: var(--ob-space-1); }
```

**A field with an error.** Check on send, add the sentence, and move focus to the first field that is wrong:

```html
<label class="ob-label" for="email">Email (required)</label>
<input class="ob-field" id="email" type="email" required aria-invalid="true" aria-describedby="email-error email-hint">
<p class="ob-help is-stop" id="email-error"><i class="ob-state is-stop" aria-hidden="true"></i>Give an email address, such as name@example.com.</p>
<p class="ob-help" id="email-hint">For example, name@example.com.</p>
```

When it is right again, remove the sentence, `aria-invalid`, and the error's id from `aria-describedby`.

**A select** is a plain one:

```html
<label class="ob-label" for="role">Role</label>
<select class="ob-field" id="role"><option>Viewer</option><option>Developer</option></select>
```

**A theme setting.** The first script goes in the `<head>`, before the page is drawn, so it never flashes the wrong ground:

```html
<script>try { document.documentElement.dataset.ob = localStorage.getItem('theme') || 'auto' } catch {}</script>
```

```html
<fieldset class="ob-fieldset" id="theme">
  <legend class="ob-label">Theme</legend>
  <div class="ob-options">
    <label><input type="radio" name="theme" value="light">Light</label>
    <label><input type="radio" name="theme" value="dark">Dark</label>
    <label><input type="radio" name="theme" value="auto">Automatic</label>
  </div>
</fieldset>
<script>
  document.querySelector(`#theme [value="${document.documentElement.dataset.ob}"]`).checked = true
  document.querySelector('#theme').addEventListener('change', e => {
    document.documentElement.dataset.ob = e.target.value
    try { localStorage.setItem('theme', e.target.value) } catch {}
  })
</script>
```

**Asking before something is lost.** One dialog can serve every row. Open it from a button with `data-ob-dialog`, and give the button that agrees a value. Escape and "Keep them" leave the value empty. Put the person's name in the title when it opens:

```html
<button class="ob-btn is-tight" type="button" data-ob-dialog="ask" data-name="Mei Tanaka">Remove<span class="ob-sr"> Mei Tanaka</span></button>

<dialog class="ob-dialog" id="ask" aria-labelledby="ask-title">
  <div class="ob-dialog-head"><h2 class="ob-title" id="ask-title">Remove this person?</h2></div>
  <p class="ob-dialog-body">They lose access at once. Their work stays.</p>
  <div class="ob-dialog-foot">
    <button class="ob-btn" type="button" data-ob-close autofocus>Keep them</button>
    <button class="ob-btn is-stop" type="button" data-ob-close="remove">Remove</button>
  </div>
</dialog>
```

```js
let from
document.addEventListener('click', e => { from = e.target.closest('[data-ob-dialog="ask"]') || from })
ask.addEventListener('close', () => { if (ask.returnValue === 'remove') remove(from.dataset.name) })
```

If you call `showModal()` yourself, set `returnValue = ''` first, or Escape repeats the last answer. If the button that opened the dialog is gone afterward, move focus to the heading of the list.

**A table with a state and an action:**

```html
<div class="ob-scroll">
  <table class="ob-table" data-ob-sort>
    <caption>Members</caption>
    <thead><tr><th scope="col" aria-sort="none"><button type="button">Name</button></th><th scope="col" aria-sort="none"><button type="button">Status</button></th><th scope="col"><span class="ob-sr">Actions</span></th></tr></thead>
    <tbody><tr><th scope="row">Mei Tanaka</th><td><i class="ob-state is-done" aria-hidden="true"></i> Active</td><td class="num"><button class="ob-btn is-tight" type="button" data-ob-dialog="ask" data-name="Mei Tanaka">Remove<span class="ob-sr"> Mei Tanaka</span></button></td></tr></tbody>
  </table>
</div>
```

`data-value` on a cell sorts by that value instead of its words. After you add a row, set every `aria-sort` back to `none`, because the order is no longer true.

## Posters

Full-width bands that cut between white and black. One or two may be a full neon with black text. The content sits in a column of `var(--ob-page)`.

```html
<section data-ob="dark">
  <h1 class="ob-hero">Fly the ship</h1>
  <p class="ob-system">One line of the machine talking.</p>
  <a class="ob-slab" href="/start">Start</a>
</section>
```

**The bar** runs off one edge of whatever holds it, so its container must touch that edge:

```html
<h2 class="ob-bar ob-section-title">What it costs</h2>
```

**The ledger** is for anything that would be a grid of feature cards:

```html
<ul class="ob-ledger">
  <li class="ob-ledger-row"><div><b>Seat</b><span>One person, every project</span></div><strong>$20</strong></li>
  <li class="ob-ledger-row"><div><b>Storage</b><span>Up to 50 GB</span></div><strong>$5</strong></li>
</ul>
```

**The rail** is for steps, only when the order is real. Put `overflow-x: clip` on the band, because its line runs off the right edge:

```html
<ol class="ob-rail">
  <li><b>Sign up</b><span class="ob-system">Two minutes</span></li>
  <li class="is-you"><b>Connect</b><span class="ob-system">You are here</span></li>
  <li><b>Ship</b><span class="ob-system">Next</span></li>
</ol>
```

## Lists that show state

Group by what needs doing, not by kind: needs you, working, quiet. Two lines per row at most. The selected row flips to ink.

```html
<nav aria-label="Sessions" data-ob="dark">
  <h2 class="ob-title">Needs you</h2>
  <a class="ob-row" href="#navigation" aria-current="true">
    <span class="grow"><b>Navigation</b><small>Do you want me to merge it?</small></span>
    <span class="ob-chip is-loud is-you" aria-hidden="true">You</span>
    <i class="ob-state is-you" role="img" aria-label="Needs you"></i>
  </a>
  <h2 class="ob-title">Working</h2>
  <a class="ob-row" href="#engineering">
    <span class="grow"><b>Engineering</b><small>Rebuilding the index</small></span>
    <i class="ob-state is-working" role="img" aria-label="Working"></i>
  </a>
</nav>
```

A row is a link if it opens something and a button if it does something.

## Chat

No bubbles. The person's words sit in a frame on the right, the agent's words are the page, and the system's words are Courier. If something is waiting on the person, the answer is the one pink button.

```html
<div class="ob-chat">
  <div class="ob-said is-you"><h3 class="ob-sr">You said</h3><p>Can we dock on time?</p></div>
  <div class="ob-tool"><i class="ob-state is-done" role="img" aria-label="Done"></i><span class="grow">Read plot-0412.json</span><span>14:02</span></div>
  <div class="ob-said"><h3 class="ob-sr">Agent said</h3><p>Yes, at 16:40. Do you want me to merge it?</p></div>
  <div>
    <button class="ob-btn is-you" type="button">Merge it</button>
    <button class="ob-btn" type="button">Show the diff</button>
  </div>
</div>
<form class="ob-composer">
  <label class="ob-sr" for="reply">Reply to Navigation</label>
  <textarea id="reply" placeholder="Reply to Navigation"></textarea>
  <div><span class="ob-meta">Return sends</span><button class="ob-btn is-primary">Send</button></div>
</form>
```

A side question, a shell command and the modes: copy them from Message box and modes in [parts.md](parts.md). A side answer goes in the thread, framed off from it:

```html
<div class="ob-said is-side"><h3 class="ob-sr">Side answer</h3><p><span class="ob-chip is-side">Side question</span> What is the docking speed?</p><p>0.2 meters a second.</p></div>
```

Announce a finished reply once, in one `role="status"` region. Do not make the whole stream live.

A diff keeps its signs, so it reads without color:

```html
<pre class="ob-diff"><span>export function approach(ship) {</span><span class="del">  return dockAt(ship.heading)</span><span class="add">  return dock(ship.heading, ship.speed)</span><span>}</span></pre>
```

## Canvas

The board belongs to the person. The system styles the tools and the defaults, and never recolors their notes.

```html
<div class="ob-canvas" data-ob="dark">
  <div class="ob-note" style="left: 120px; top: 80px; width: 160px; background: var(--ob-orange)">What changed</div>
  <div class="ob-picked" style="left: 116px; top: 76px; width: 168px; height: 100px"><i></i><i></i><i></i><i></i></div>
</div>
<div class="ob-toolbar" role="toolbar" aria-label="Board tools">
  <button type="button" aria-label="Select" aria-pressed="true"><svg class="ob-icon" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 3l10 6-5 1-2 5z"/></svg></button>
  <button type="button" aria-label="Note" aria-pressed="false"><svg class="ob-icon" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3h12v8l-4 4H3zM15 11h-4v4"/></svg></button>
</div>
```

A canvas is a picture to a screen reader. Give it a list view beside it that holds the same things, and a way to move them without dragging.

## React and other frameworks

`orbital.js` listens on the document and reads the markup when a part is used. Components can come and go, and nothing needs an effect or a cleanup.

- **Menu, tooltip, dialog:** render the markup with its resting state (`hidden`, `aria-expanded="false"`) and let `orbital.js` change it. Do not also keep that state in the component.
- **Tabs:** either leave them alone too, or keep the chosen tab in your own state and set it in `onClick`. Arrow keys send a click, so your handler hears them.
- **Tables:** if the framework renders the rows, sort your data and set `aria-sort` yourself. Do not use `data-ob-sort`, which moves the rows in the page.
- **Another library already runs the part** (Radix, React Aria, Headless UI): use the class for the look, leave out the `data-ob-` attributes, and put `data-ob-manual` on tabs and toolbars.
- **Toast:** `import { toast } from 'orbital-brutalism'`, then `toast('Branch pushed')`. States: `done`, `stop`, `you`, `working`.

```jsx
import { useId } from 'react'

export function SessionMenu({ onRename, onClose }) {
  const id = useId()
  return (
    <div className="ob-pop">
      <button className="ob-btn" type="button" data-ob-menu="" aria-haspopup="menu" aria-expanded="false" aria-controls={id}>Session actions</button>
      <div className="ob-menu" role="menu" aria-label="Session actions" id={id} hidden>
        <button type="button" role="menuitem" onClick={onRename}>Rename</button>
        <button type="button" role="menuitem" className="is-stop" onClick={onClose}>Close session</button>
      </div>
    </div>
  )
}
```

## Tailwind and shadcn/ui

Tailwind 4: import the adapter after Tailwind. It adds the tokens as `ob-` utilities (`bg-ob-pink`, `text-ob-text-2`, `font-ob-display`) and turns off corners and soft shadows.

```css
@import 'tailwindcss';
@import 'orbital-brutalism/orbital.css';
@import 'orbital-brutalism/adapters/tailwind.css';
```

shadcn/ui: also import `orbital-brutalism/adapters/shadcn.css` after your own theme block. It sets shadcn's variables, so its components take the colors, the square corners and the focus color. Then fix by hand what variables cannot reach: selected states that tint instead of flipping, and soft shadows written into a component.

## Next to styles you already have

- Nothing is set on bare elements, so the system does not restyle the rest of a page.
- A reset that is not in a cascade layer, such as `button { border: 0 }`, can win by coming later. Load `orbital.css` after it.
- To make your own styles always win, put the system in a layer: `@import url('orbital.css') layer(orbital);`
- To use the look in one place only, put `class="ob" data-ob="light"` on that element instead of on `<body>` and `<html>`.
- Only want the colors and sizes? Load `tokens.css` alone.
