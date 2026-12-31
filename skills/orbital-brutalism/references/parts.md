# Parts

Made from index.html by scripts/build.mjs. The markup is what the page runs. Copy it, change the words and the ids, keep the roles and the `aria-` attributes.

Headings here are `h4` because of where they sit on the page. Use the level that fits yours. Lay the parts out with your own classes.

- [Button](#button)
- [Checkbox, switch and options](#checkbox-switch-and-options)
- [Text field](#text-field)
- [Tabs](#tabs)
- [Menu](#menu)
- [Dialog](#dialog)
- [Toast and notice](#toast-and-notice)
- [Tooltip](#tooltip)
- [State marks and chips](#state-marks-and-chips)
- [Message box and modes](#message-box-and-modes)
- [Meter](#meter)
- [Disclosure](#disclosure)
- [Table](#table)

## Button

One thing happens. Under the pointer it flips. Pink is kept for the button that answers something waiting on you.

```html
<div>
  <button class="ob-btn is-primary" type="button">Send</button>
  <button class="ob-btn is-you" type="button">Approve</button>
  <button class="ob-btn" type="button">Open</button>
  <button class="ob-btn is-quiet" type="button">Cancel</button>
  <button class="ob-btn is-stop" type="button">Delete</button>
  <button class="ob-btn" type="button" aria-disabled="true" aria-describedby="why">Publish</button>
</div>
<p class="ob-help" id="why">You can publish once the build has passed.</p>
```

**Use it for:** Doing something here: send, open, delete. The label is a verb that makes sense by itself.
**Not for:** Going somewhere. That is a link, and a link can be opened in a new tab.

**Keys**
- `Tab`: Moves to the button
- `Enter` `Space`: Presses it

**Built in**
- A real `<button>`
- 36px tall, 48px under a finger
- A button that is off for now stays in the Tab order and says why

## Checkbox, switch and options

Three ways to choose. A checkbox is part of an answer you will send. A switch takes effect at once. Options are a few answers of which one is always on.

```html
<div>
  <label class="ob-choice"><input type="checkbox" class="ob-check" checked> Notify me</label>
  <label class="ob-choice"><input type="checkbox" class="ob-check"> Include logs</label>
  <label class="ob-choice"><input type="checkbox" role="switch" class="ob-switch" checked> Follow along</label>
</div>
<fieldset class="ob-fieldset">
  <legend class="ob-label">Show</legend>
  <div class="ob-options">
    <label><input type="radio" name="show" checked>Chat</label>
    <label><input type="radio" name="show">Files</label>
    <label><input type="radio" name="show">Terminal</label>
  </div>
</fieldset>
```

**Use it for:** Two to five short options. More than that is a list or a select.
**Not for:** Actions. If picking it does something you cannot undo, use a button.

**Keys**
- `Space`: Turns a checkbox or switch on or off
- `←` `→`: Moves the choice in a set of options
- `Tab`: Goes past the set, not through it

**Built in**
- Native inputs under every one
- The words are part of the target
- On is a different shape, so it does not rest on the green

## Text field

A label above, a frame, and a sentence that says how to fix it. Try sending this one empty, then with `main`.

```html
<form novalidate>
  <label class="ob-label" for="branch">Branch <span>(required)</span></label>
  <input class="ob-field" id="branch" name="branch" required autocomplete="off" spellcheck="false" aria-describedby="branch-hint">
  <p class="ob-help" id="branch-hint">For example, feature/dock.</p>
  <button class="ob-btn is-primary" type="submit">Create branch</button>
</form>
```

**Use it for:** Anything typed. Say what is needed before the mistake, not after it.
**Not for:** Hiding the label in the placeholder. It leaves as soon as you type.

**Keys**
- `Tab`: Moves to the field, then the button
- `Enter`: Sends the form. If something is wrong, focus goes to the first field that needs you

**Built in**
- The hint and the error are tied to the field, so they are read with it
- An error is a cross, a thicker frame and a sentence
- Checked on send, so nobody is told off halfway through a word

## Tabs

A few views of the same thing, one at a time. The chosen one flips to ink.

```html
<div class="ob-tabs" role="tablist" aria-label="Session">
  <button role="tab" type="button" id="t1" aria-controls="p1" aria-selected="true">Changes</button>
  <button role="tab" type="button" id="t2" aria-controls="p2" aria-selected="false">Tests</button>
  <button role="tab" type="button" id="t3" aria-controls="p3" aria-selected="false">Log</button>
</div>
<div role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">Two files changed. The docking call has its new name.</div>
<div role="tabpanel" id="p2" aria-labelledby="t2" tabindex="0" hidden>40 passed. None failed.</div>
<div role="tabpanel" id="p3" aria-labelledby="t3" tabindex="0" hidden>14:02 read 6 files. 14:03 ran the tests.</div>
```

**Use it for:** Views someone moves between often, such as changes, tests and log.
**Not for:** Steps in order, or things people need to compare. Put those on the page.

**Keys**
- `Tab`: Moves to the chosen tab, then to its panel
- `←` `→`: Moves between tabs and shows each one
- `Home` `End`: First and last tab

**Built in**
- One Tab stop for the set
- Each panel is named by its tab

## Menu

A short list of actions that floats, so it gets the hard shadow. Delete goes last, under a rule.

```html
<div class="ob-pop">
  <button class="ob-btn" type="button" id="more" data-ob-menu aria-haspopup="menu" aria-expanded="false" aria-controls="more-menu">Session actions</button>
  <div class="ob-menu" role="menu" id="more-menu" aria-labelledby="more" hidden>
    <button role="menuitem" type="button">Rename</button>
    <button role="menuitem" type="button">Move to project</button>
    <button role="menuitem" type="button">Copy link</button>
    <button role="menuitem" type="button" class="is-stop">Close session</button>
  </div>
</div>
```

**Use it for:** Four to ten actions on one thing.
**Not for:** Site navigation. That is a list of links, and it should be in view.

**Keys**
- `Enter` `Space` `↓`: Opens it on the first item
- `↑`: Opens it on the last item
- `↑` `↓` `Home` `End`: Moves through the items
- A letter: Jumps to the next item that starts with it
- `Esc`: Closes it and goes back to the button

**Built in**
- Focus always comes back to where it was
- The focused item flips, the same as under the pointer

## Dialog

It stops everything, so it had better matter. The title is the question and the buttons are the answers.

```html
<button class="ob-btn is-stop" type="button" data-ob-dialog="ask">Close session</button>
<dialog class="ob-dialog" id="ask" aria-labelledby="ask-title" aria-describedby="ask-text">
  <div class="ob-dialog-head"><h4 class="ob-title" id="ask-title">Close this session?</h4></div>
  <p class="ob-dialog-body" id="ask-text">The agent is still working. Closing stops it, and the last four minutes are lost.</p>
  <div class="ob-dialog-foot">
    <button class="ob-btn" type="button" data-ob-close="keep" autofocus>Keep it open</button>
    <button class="ob-btn is-stop" type="button" data-ob-close="close">Close session</button>
  </div>
</dialog>
```

**Use it for:** Something that cannot be undone, or that has to be answered first.
**Not for:** News. Use a notice or a toast.

**Keys**
- `Tab`: Stays inside while it is open
- `Esc`: Closes it and changes nothing
- On closing: Focus goes back to the button that opened it

**Built in**
- The browser's own `<dialog>`, so the page behind it is really out of reach
- Focus starts on the safe answer

## Toast and notice

The machine telling you something. A toast reports what just happened. A notice stays on the page, next to what it is about.

```html
<div>
  <button class="ob-btn" type="button">Push the branch</button>
  <button class="ob-btn" type="button">Copy link</button>
</div>
<div class="ob-notice"><span><b>Disk is 91% full.</b> Builds stop at 95%.</span></div>
<div class="ob-notice is-stop"><i class="ob-state is-stop" role="img" aria-label="Error"></i><span><b>The build failed.</b> Two tests did not pass. Nothing was deployed.</span></div>
```

**Use it for:** Toast: a result you asked for. Notice: something that stays true until it is fixed.
**Not for:** An error that needs an answer. A message people may miss must also be somewhere else.

**Keys**
- Nothing: A toast never takes focus. You carry on where you were
- `Tab`: Dismiss is at the end of the page. Afterward, focus goes back

**Built in**
- Read out through one quiet live region that is there from the start
- No timer. It leaves when you say so
- Three at most

## Tooltip

A name for a control that is only an icon. If people need the words to do the job, print the words.

```html
<div class="ob-pop">
  <button class="ob-btn is-icon" type="button" data-ob-tip aria-labelledby="new-tip"><svg class="ob-icon" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 3v12M3 9h12"/></svg></button>
  <span class="ob-tip" role="tooltip" id="new-tip" hidden>New chat</span>
</div>
```

**Use it for:** Naming icon buttons in a toolbar.
**Not for:** Rules, errors or links. A finger cannot hover.

**Keys**
- `Tab`: Shows it when the button gets focus
- `Esc`: Puts it away without moving focus

**Built in**
- You can move the pointer onto it, and it stays
- It is the button's real name, not a copy of it

## State marks and chips

Eight states, eight shapes. The working mark is a block in orbit. A chip puts a fact in words; the loud one means it is your turn.

```html
<ul>
  <li><i class="ob-state is-working" role="img" aria-label="Working"></i> Engineering</li>
  <li><i class="ob-state is-you" role="img" aria-label="Needs you"></i> Navigation <span class="ob-chip is-loud is-you" aria-hidden="true">Needs you</span></li>
  <li><i class="ob-state is-stop" role="img" aria-label="Error"></i> Sensors</li>
  <li><i class="ob-state is-done" role="img" aria-label="Done"></i> Cargo</li>
  <li><i class="ob-state is-idle" role="img" aria-label="Idle"></i> Archive</li>
  <li><i class="ob-state is-off" role="img" aria-label="Offline"></i> Probe</li>
  <li><i class="ob-state is-helper" role="img" aria-label="Helper working"></i> Star chart search</li>
  <li><i class="ob-state is-system" role="img" aria-label="Stalled"></i> Tide tables</li>
</ul>
```

**Use it for:** The state of a thing that works by itself: an agent, a build, a ship.
**Not for:** Categories or people. Those get a word and no color. Modes have marks of their own, below.

**Keys**
- None: These are not controls

**Built in**
- Every mark has its word as a text alternative
- The loud chip repeats the mark, so it is hidden from screen readers and nothing is read twice
- Holds still when motion is off

## Message box and modes

Three boxes that send to three places, so they never look alike. The mode chip says how much the tool may do before it asks: an outline plans, a solid block acts, and orange acts without asking.

```html
<div class="ob-composer">
  <label class="ob-sr" for="to-chat">Reply to Navigation</label>
  <textarea id="to-chat" placeholder="Reply to Navigation"></textarea>
  <div><span class="ob-mode is-plan">Plan</span><button class="ob-btn is-primary" type="button">Send</button></div>
</div>
<div class="ob-composer is-side">
  <label class="ob-composer-to" for="to-side"><i class="ob-state is-helper" aria-hidden="true"></i>Side question: not part of the chat</label>
  <textarea id="to-side" placeholder="Ask without stopping the work"></textarea>
  <div><span class="ob-mode is-auto">Auto</span><button class="ob-btn is-side" type="button">Ask</button></div>
</div>
<div class="ob-composer is-shell">
  <label class="ob-composer-to" for="to-shell"><span aria-hidden="true">!</span>Shell command: runs on this machine</label>
  <textarea id="to-shell" spellcheck="false" placeholder="git status"></textarea>
  <div><span class="ob-meta">Return runs it</span><button class="ob-btn" type="button">Run</button></div>
</div>
<p><span class="ob-mode is-plan">Plan</span> <span class="ob-mode is-auto">Auto</span> <span class="ob-mode is-shell">Shell</span> <span class="ob-mode is-system">Accept edits</span></p>
```

**Use it for:** Any tool where the same box can send words to different places, or where a tool can act by itself.
**Not for:** Decoration. If everything goes to one place, use the plain box.

**Keys**
- `Tab`: Moves to the box, then its button

**Built in**
- The header is the field's label, so where the words go is read out before you type
- Color, header and button each say it, so no one has to see the blue
- Each mode has its own fill, mark and word

## Meter

How much of something is used. The ink edge marks the value, because green against white is only 1.3 to 1.

```html
<div><span id="ctx">Context used</span><b aria-hidden="true">58%</b></div>
<div class="ob-meter" role="meter" aria-labelledby="ctx" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58" aria-valuetext="58 percent"><i style="width:58%"></i></div>
```

**Use it for:** A level with a known limit, such as disk or context.
**Not for:** Work in progress with no known end. Use the working mark.

**Keys**
- None: This is not a control

**Built in**
- The number is printed as well as drawn
- Its value is given in words

## Disclosure

More, for people who want more. The code samples on this page are all this part.

```html
<details class="ob-more">
  <summary>What was read</summary>
  <p>plot-0412.json and five more, at 14:02.</p>
</details>
```

**Use it for:** Detail that most people can skip.
**Not for:** Hiding something people need to decide.

**Keys**
- `Enter` `Space`: Opens and closes it

**Built in**
- The browser's own `<details>`. Find in page can open it, where the browser supports that

## Table

Rules, no boxes. This one is real: it is the state of every part above. Sort it by any column with an arrow.

```html
<div class="ob-scroll" tabindex="0" role="region" aria-labelledby="cap-status">
  <table class="ob-table" data-ob-sort>
    <caption id="cap-status">Parts and what has been checked</caption>
    <thead><tr><th scope="col" aria-sort="none"><button type="button">Part</button></th><th scope="col" aria-sort="none"><button type="button">Built on</button></th><th scope="col">Script checked</th><th scope="col">Screen reader</th></tr></thead>
    <tbody>
      <tr><th scope="row">Button</th><td>button</td><td>Keys, name, state</td><td>Not yet</td></tr>
      <tr><th scope="row">Checkbox, switch and options</th><td>input</td><td>Keys, name, state</td><td>Not yet</td></tr>
      <tr><th scope="row">Text field</th><td>input</td><td>Keys, name, error</td><td>Not yet</td></tr>
    </tbody>
  </table>
</div>
```

**Use it for:** Things people compare across the same few facts.
**Not for:** Laying out a page.

**Keys**
- `Tab`: Moves through the headers that sort, and to the table itself when it has to scroll
- `Enter` `Space`: Sorts by that column, then turns it round

**Built in**
- Headers are tied to their cells
- The sort is said as well as drawn
- A narrow screen scrolls the table, not the page
