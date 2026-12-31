# Changelog

This project follows [semantic versioning](https://semver.org). Within a major version no class, token, attribute or file named in the guide is renamed or removed. How something looks may still be corrected, and the change is listed here.

## 1.0.0

December 2026. The first public release.

- One include: `orbital.js` brings `orbital.css`, which holds the fonts, the tokens and the parts.
- An npm package, with a command that prints the guide, copies the files, and checks code against the system.
- A guide for agents, as a skill, a Claude Code plugin and `llms.txt`.
- `data-ob="auto"` follows the device's light or dark setting.
- `orbital.js` replaces `behavior.js`. It listens on the document, so parts added later by a framework work without setup.
- A button with `aria-disabled="true"` now ignores presses.
- Blue, a fifth signal, for what is off the main thread: `--ob-blue`, `--ob-blue-ink`, `--ob-blue-wash`, and `is-side` on the message box, a message, a button, a chip and a notice.
- A mark for a helper in the background (`ob-state is-helper`), one for slow or stalled (`ob-state is-system`), chips that tell modes apart (`ob-mode`), and a message box for shell commands (`ob-composer is-shell`).
- Adapters for Tailwind and shadcn/ui, and two starter pages.

## 0.2

December 2026. Accessibility.

- More contrast, forced colors, a motion switch, 48px targets on touch screens, and type in rem.
- Skip link, screen reader text, options as radios, sortable table head, popover, toast stack, native dialog, disclosure.
- The checkbox is black with a green tick, the meter ends in an ink edge, the focus ring sits inside packed rows, tabs wrap, and the select has its own arrow.
- `tokens.json` in the Design Tokens format.

## 0.1

December 2026. Tokens, parts and fonts, taken from the Zero Vector site, with a new layer for apps.
