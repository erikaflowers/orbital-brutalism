#!/usr/bin/env node
// Makes the files that are built from others. No dependencies.
//   node scripts/build.mjs          writes them
//   node scripts/build.mjs --check  fails if one is out of date
//
//   orbital.css                                  fonts/fonts.css + tokens.css + components.css + the auto theme
//   tokens.json                                  tokens.css in the Design Tokens format (2025.10)
//   skills/orbital-brutalism/references/parts.md   every part on the page, for agents
//   skills/orbital-brutalism/references/design.md  a copy of DESIGN.md, so the skill works on its own
//   llms.txt                                     where an agent starts on the web
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const at = p => new URL(`../${p}`, import.meta.url), read = p => readFileSync(at(p), 'utf8');
const pkg = JSON.parse(read('package.json')), VERSION = pkg.version, SITE = pkg.homepage;
const css = read('tokens.css'), out = {};
const need = (value, what) => { if (!value) throw new Error(`build: ${what}`); return value; };

/* ── tokens.css, taken apart ── */
const block = (open, from = 0) => { const i = css.indexOf(open, from), a = css.indexOf('{', i) + 1; need(i >= 0, `no block ${open}`); return css.slice(a, css.indexOf('\n}', a)); };
const decls = text => [...text.matchAll(/--ob-([\w-]+):\s*([^;]+);(?:[ \t]*\/\*\s*([\s\S]*?)\s*\*\/)?/g)].map(([, name, value, note = '']) => ({ name, value: value.trim(), note: note.replace(/\s+/g, ' ') }));
const dark = block("[data-ob='dark'] {", css.indexOf('── Dark'));
const moreRule = theme => need(css.split('\n').find(l => l.startsWith(theme === 'light' ? "[data-ob-contrast='more'], " : "[data-ob-contrast='more'][data-ob='dark']")), `no more-contrast rule for ${theme}`);
const flat = list => list.map(d => `--ob-${d.name}: ${d.value};`).join(' ');

/* ── orbital.css ── */
const darkMore = flat(decls(moreRule('dark')));
out['orbital.css'] = `/*! Orbital Brutalism ${VERSION} | MIT | ${SITE} | Built by scripts/build.mjs: change the sources, not this file. */
${read('fonts/fonts.css').replace(/url\('/g, "url('fonts/")}
${css}
/* ── Auto: light or dark, as the device says ───────────────────────────────── */
@media (prefers-color-scheme: dark) {
  [data-ob='auto'] { color-scheme: dark; ${flat(decls(dark))} }
  [data-ob-contrast='more'][data-ob='auto'], [data-ob-contrast='more'] [data-ob='auto'] { ${darkMore} }
}
@media (prefers-color-scheme: dark) and (prefers-contrast: more) { [data-ob='auto'] { ${darkMore} } }

${read('components.css')}`;

/* ── tokens.json ── */
const color = v => {
  const m = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(v), rgb = m ? m.slice(1, 4).map(Number) : [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16));
  return { colorSpace: 'srgb', components: rgb.map(n => +(n / 255).toFixed(4)), alpha: m ? +m[4] : 1, hex: '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join('') };
};
const size = v => { const m = /^([\d.]+)(px|rem)$/.exec(v); return m && { value: +m[1], unit: m[2] }; };
const token = ({ name, value, note }) => {
  const from = /^\[(site|new)\]\s*/.exec(note), t = {};
  let m;
  if (name === 'radius') Object.assign(t, { $type: 'dimension', $value: { value: 0, unit: 'px' } });
  else if (/^(#|rgba)/.test(value)) Object.assign(t, { $type: 'color', $value: color(value) });
  else if (name.startsWith('font-')) Object.assign(t, { $type: 'fontFamily', $value: value.split(',').map(s => s.trim().replace(/'/g, '')) });
  else if (size(value)) Object.assign(t, { $type: 'dimension', $value: size(value) });
  else if ((m = /^(\d+)ms$/.exec(value))) Object.assign(t, { $type: 'duration', $value: { value: +m[1], unit: 'ms' } });
  else if ((m = /^cubic-bezier\((.+)\)$/.exec(value))) Object.assign(t, { $type: 'cubicBezier', $value: m[1].split(',').map(Number) });
  else if ((m = /^clamp\(([^,]+), ([^,]+), ([^)]+)\)$/.exec(value))) Object.assign(t, { $type: 'dimension', $value: size(m[3]) });
  else if ((m = /^(-?[\d.]+)(em)?$/.exec(value))) Object.assign(t, { $type: 'number', $value: +m[1] });
  else return null;
  const words = note.slice(from ? from[0].length : 0);
  if (words) t.$description = words;
  t.$extensions = { 'design.zerovector.orbital-brutalism': { css: `--ob-${name}`, value, ...(from && { origin: from[1] }) } };
  return t;
};
const group = text => Object.fromEntries(decls(text).map(t => [t.name, token(t)]).filter(([, t]) => t));
out['tokens.json'] = JSON.stringify({
  $description: `Orbital Brutalism ${VERSION}. Made from tokens.css by scripts/build.mjs. Fluid sizes carry their largest value here and the full clamp() under $extensions.`,
  base: group(block(':root {')), light: group(block("[data-ob='light'] {")), dark: group(dark),
  'light-more-contrast': group(moreRule('light')), 'dark-more-contrast': group(moreRule('dark')),
}, null, 2) + '\n';

/* ── parts.md, from the page ── */
const html = read('index.html');
const plain = s => s.replace(/<span class="ob-sr">[\s\S]*?<\/span>/g, '').replace(/<kbd[^>]*>(.*?)<\/kbd>/g, '`$1`').replace(/<code>(.*?)<\/code>/g, '`$1`').replace(/<br\s*\/?>/g, ', ').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&rsquo;/g, "'").replace(/&ldquo;|&rdquo;|&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const inner = (s, open, close) => { const m = new RegExp(`${open}([\\s\\S]*?)${close}`).exec(s); return m ? m[1] : ''; };
const dedent = s => { const lines = s.replace(/^\n+|\s+$/g, '').split('\n'), n = Math.min(...lines.filter(l => l.trim()).map(l => /^ */.exec(l)[0].length)); return lines.map(l => l.slice(n)).join('\n'); };
const parts = [...html.matchAll(/<article class="part" id="([\w-]+)"[^>]*>([\s\S]*?)<\/article>/g)].map(([, id, body]) => {
  const title = plain(inner(body, '<h3[^>]*>', '<span class="ob-chip') || inner(body, '<h3[^>]*>', '</h3>'));
  const keys = [...inner(body, '<dl class="keys">', '</dl>').matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(([, k, v]) => `- ${plain(k)}: ${plain(v)}`);
  const facts = inner(body, '<div class="facts">', '<details class="ob-more code">'), para = h => plain(inner(facts, `${h}</h4><p>`, '</p>'));
  const built = [...inner(facts, 'Built in</h4><ul class="tidy">', '</ul>').matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, t]) => `- ${plain(t)}`);
  const demo = need(inner(body, '<div class="demo" data-demo>\\n?', '\\n    </div>\\n    <div class="heard"'), `no example for ${id}`);
  /* the long live table on the page is cut to three rows here */
  const mine = c => /^(ob|is|to)-|^(grow|num|add|del)$/.test(c); /* the page's own classes and hooks stay on the page */
  const markup = dedent(demo).replace(/ data-(toast|demo-form)(="[^"]*")?/g, '').replace(/ class="([^"]*)"/g, (_, c) => { const keep = c.split(/\s+/).filter(mine).join(' '); return keep && ` class="${keep}"`; }).replace(/(<tbody>(?:\s*<tr>[\s\S]*?<\/tr>){3})[\s\S]*?(\s*<\/tbody>)/, '$1$2');
  return { id, title, text: `## ${title}\n\n${plain(inner(body, '<p class="ob-read">', '</p>'))}\n\n\`\`\`html\n${markup}\n\`\`\`\n\n**Use it for:** ${need(para('Use it for'), `no use for ${id}`)}\n**Not for:** ${para('Not for')}\n\n**Keys**\n${keys.join('\n')}\n\n**Built in**\n${built.join('\n')}\n` };
});
need(parts.length >= 12, 'the page has fewer than twelve parts');
out['skills/orbital-brutalism/references/parts.md'] = `# Parts\n\nMade from index.html by scripts/build.mjs. The markup is what the page runs. Copy it, change the words and the ids, keep the roles and the \`aria-\` attributes.\n\nHeadings here are \`h4\` because of where they sit on the page. Use the level that fits yours. Lay the parts out with your own classes.\n\n${parts.map(p => `- [${p.title}](#${p.title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s/g, '-')})`).join('\n')}\n\n${parts.map(p => p.text).join('\n')}`;
// Its links start from the root of the repo; the copy sits two folders down, beside parts.md.
out['skills/orbital-brutalism/references/design.md'] = read('DESIGN.md')
  .replaceAll('](skills/orbital-brutalism/references/', '](').replaceAll('](skills/orbital-brutalism/', '](../');

/* ── llms.txt ── */
const S = `${SITE}skills/orbital-brutalism/`;
out['llms.txt'] = `# Orbital Brutalism ${VERSION}

> ${pkg.description} MIT.

Building UI with it? Read the guide first. It is short, and it says when to open the others.

- [Guide for agents](${S}SKILL.md): how to include it, the rules, every class, how to check your work
- [Parts](${S}references/parts.md): copyable markup, keys and accessibility for each part
- [Patterns](${S}references/patterns.md): lists, chat, canvas, posters, React, Tailwind
- [Design](${S}references/design.md): the reasoning, for when the guide does not cover it

## Include it

\`\`\`html
${need(/<pre class="ob-code" id="one-line"[^>]*><code>([\s\S]*?)<\/code>/.exec(html), 'no #one-line on the page')[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>')}
\`\`\`

## Files

- [orbital.css](${SITE}orbital.css): everything visual. Fonts are beside it in fonts/
- [orbital.js](${SITE}orbital.js): keys and focus
- [tokens.json](${SITE}tokens.json): Design Tokens format
- [Source](${pkg.repository.url.replace(/^git\+|\.git$/g, '')})
`;

/* ── The version is written by hand in these places, so it is checked here ── */
for (const [file, find] of [['orbital.js', `VERSION = '${VERSION}'`], ['index.html', `<dt>Version</dt><dd>${VERSION}</dd>`], ['CHANGELOG.md', `## ${VERSION}`], ['.claude-plugin/plugin.json', `"version": "${VERSION}"`]]) need(read(file).includes(find), `${file} does not say ${find}`);

const check = process.argv.includes('--check'), stale = Object.entries(out).filter(([f, text]) => !existsSync(at(f)) || read(f) !== text).map(([f]) => f);
if (check && stale.length) { console.error(`Out of date: ${stale.join(', ')}. Run: npm run build`); process.exit(1); }
if (!check) { mkdirSync(at('skills/orbital-brutalism/references/'), { recursive: true }); for (const f of stale) writeFileSync(at(f), out[f]); }
console.log(check ? 'Built files are up to date.' : stale.length ? `Wrote ${stale.join(', ')}` : 'Nothing to do.');
