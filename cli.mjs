#!/usr/bin/env node
// orbital-brutalism: help for people and agents who build with the system. No dependencies.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = fileURLToPath(new URL('.', import.meta.url)), here = p => join(HOME, p), read = p => readFileSync(p, 'utf8');
const pkg = JSON.parse(read(here('package.json'))), SKILL = 'skills/orbital-brutalism';
const [command, ...rest] = process.argv.slice(2), flags = rest.filter(a => a.startsWith('--')), args = rest.filter(a => !a.startsWith('--'));
const fail = text => { console.error(text); process.exit(2); };

const HELP = `Orbital Brutalism ${pkg.version}

  guide [name]      print the guide for agents, or one of: parts, patterns, design
  init              tell the agents in this project about the system (writes to AGENTS.md or CLAUDE.md)
  copy <folder>     copy orbital.css, orbital.js, the fonts and the licenses into a folder you serve
  inline            print one stylesheet with the fonts inside it, for a page that must be a single file
  check [paths]     look for names that do not exist and for things the system never does
                    --json for machines. Put orbital-ignore in a comment on a line to skip it`;

function guide(name) {
  const file = name ? `${SKILL}/references/${name}.md` : `${SKILL}/SKILL.md`;
  if (!existsSync(here(file))) fail(`There is no guide called ${name}. Try: parts, patterns, design`);
  console.log(name ? read(here(file)) : read(here(file)).replace(/^---\n[\s\S]*?\n---\n+/, ''));
}

/* Adds a marked block, or refreshes it. Everything outside the marks is left alone. */
function init() {
  const local = existsSync('node_modules/orbital-brutalism/package.json');
  const where = local ? `node_modules/orbital-brutalism/${SKILL}/SKILL.md` : `${pkg.homepage}${SKILL}/SKILL.md`;
  const run = local ? 'npx orbital-brutalism' : 'npx github:erikaflowers/orbital-brutalism';
  const START = '<!-- orbital-brutalism:start -->', END = '<!-- orbital-brutalism:end -->';
  const block = `${START}\n## Design system\n\nThe UI here uses Orbital Brutalism. Before you write or change any UI, read ${where}. Afterward, run \`${run} check <the paths you changed>\` and fix what it finds.\n${END}`;
  const files = ['AGENTS.md', 'CLAUDE.md'], file = files.find(f => existsSync(f) && read(f).includes(START)) || files.find(existsSync) || 'AGENTS.md', old = existsSync(file) ? read(file) : '';
  const a = old.indexOf(START), b = old.indexOf(END);
  if (a >= 0 && b < a) fail(`${file} has the start mark but no end mark. Fix that by hand, then run init again.`);
  const text = a >= 0 ? old.slice(0, a) + block + old.slice(b + END.length) : `${old.trimEnd()}${old.trim() ? '\n\n' : ''}${block}\n`;
  if (text !== old) writeFileSync(file, text);
  console.log(`${text === old ? 'Already in' : 'Wrote to'} ${file}.`);
}

function copy(to) {
  if (!to) fail('Say where to: orbital-brutalism copy public/orbital');
  mkdirSync(to, { recursive: true });
  for (const f of ['orbital.css', 'orbital.js', 'fonts', 'LICENSE']) cpSync(here(f), join(to, f), { recursive: true });
  console.log(`Copied version ${pkg.version} into ${to}. Load ${to}/orbital.css and ${to}/orbital.js.`);
}

const inline = () => process.stdout.write(read(here('orbital.css')).replace(/url\('(fonts\/[\w.-]+)'\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(here(f)).toString('base64')})`));

/* ── check ── Reads text, not a rendered page, so it can miss things and it can be wrong. */
const STYLES = new Set(['.css', '.scss', '.less']), MARKUP = new Set(['.html', '.htm', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte', '.astro', '.mdx', '.md']);
const SKIP = new Set(['node_modules', 'dist', 'build', 'coverage', 'vendor', 'out']);
const own = f => ['orbital.css', 'orbital.js'].includes(basename(f)) && /Orbital Brutalism/.test(read(f).slice(0, 200));

/* Lengths of one shadow: x y blur spread. */
const blurred = value => value.split(/,(?![^(]*\))/).some(s => { const n = s.replace(/[a-z-]+\([^)]*\)|#[\da-f]+/gi, '').match(/-?[\d.]+(?:px|rem|em)?(?=\s|$)/g) || []; return n.length >= 3 && parseFloat(n[2]) > 0; });
const NEON = /^var\(--ob-(pink|green|orange|red|blue)\)/;
const CSS_RULES = [
  [/^(?:-webkit-)?border(?:-[a-z]+)*-radius$/, v => !/^(0(px|rem|em|%)?|var\(--ob-radius\)|inherit|unset|initial)(\s|$|!)/.test(v), 'error', 'no-corners', 'Nothing has a rounded corner. Remove it, or use var(--ob-radius)'],
  [/^box-shadow$/, blurred, 'error', 'no-blur', 'Shadows are hard. Use var(--ob-shadow), and only on things that float'],
  [/^(?:backdrop-)?filter$/, v => /blur\(|drop-shadow\(/.test(v), 'error', 'no-blur', 'No blur and no soft shadow'],
  [/^background(?:-image)?$/, v => /gradient\(/.test(v), 'error', 'no-gradient', 'Color is flat. Use one token'],
  [/^outline(?:-style|-width)?$/, v => /^(none|0(px)?)(\s|$|!)/.test(v), 'error', 'keep-focus', 'Do not remove the focus ring. The system draws one inside .ob'],
  [/^letter-spacing$/, v => /^\+?\.?\d*\.?\d*[1-9]/.test(v), 'warning', 'no-tracking', 'Never add letter-spacing. Big type is tightened with --ob-track-poster'],
  [/^font-style$/, v => /^(italic|oblique)/.test(v), 'warning', 'no-italics', 'Emphasis is weight, not italics'],
  [/^text-transform$/, v => /^uppercase/.test(v), 'warning', 'sentence-case', 'Sentence case. One billboard title per site may be in capitals'],
  [/^color$/, v => NEON.test(v), 'warning', 'neon-text', 'A neon as text only works on black. On white or in either theme, use the -ink token, or a chip'],
  [/^font-family$/, v => !/var\(|inherit|unset|initial/.test(v), 'warning', 'use-font-tokens', 'Use --ob-font-display, -body, -system or -code'],
  [/^(?:color|fill|stroke|caret-color|accent-color|(?:background|border|outline)(?:-[a-z]+)*)$/, v => /#[\da-f]{3,8}\b|\b(?:rgb|hsl|oklch|lab|lch)a?\(/i.test(v), 'warning', 'use-color-tokens', 'Use a token, or the theme cannot change it'],
];
const TAILWIND = [
  [/^rounded(?!-none$)(-|$)/, 'error', 'no-corners', 'Nothing has a rounded corner'],
  [/^(drop-)?shadow-(xs|sm|md|lg|xl|2xl)$|^shadow$/, 'error', 'no-blur', 'Shadows are hard. Use var(--ob-shadow)'],
  [/^bg-(gradient|linear|radial|conic)-/, 'error', 'no-gradient', 'Color is flat'],
  [/^(backdrop-)?blur(-|$)/, 'error', 'no-blur', 'No blur'],
  [/^tracking-wid/, 'warning', 'no-tracking', 'Never add letter-spacing'],
  [/^italic$/, 'warning', 'no-italics', 'Emphasis is weight, not italics'],
];

const names = css => ({ classes: new Set([...css.matchAll(/\.(ob-[a-z][\w-]*)/g)].map(m => m[1])), tokens: new Set([...css.matchAll(/(--ob-[\w-]+)\s*:/g)].map(m => m[1])) });
const near = (word, list) => { const d = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; }; return [...list].map(w => [d(word, w), w]).sort((a, b) => a[0] - b[0]).find(([n]) => n <= 3)?.[1]; };

/* What sits inside class="…" or className={…}, and where it starts. */
const classText = line => [...line.matchAll(/\bclass(?:Name)?\s*=\s*(["'{])/g)].map(m => {
  const from = m.index + m[0].length, open = m[1];
  if (open !== '{') return [line.slice(from).split(open)[0], from];
  let depth = 1, i = from;
  for (; i < line.length && depth; i++) depth += line[i] === '{' ? 1 : line[i] === '}' ? -1 : 0;
  return [line.slice(from, depth ? i : i - 1), from];
});

function check(paths) {
  const files = [], walk = p => {
    if (!existsSync(p)) fail(`There is nothing at ${p}`);
    if (statSync(p).isDirectory()) { for (const n of readdirSync(p)) if (!SKIP.has(n) && !n.startsWith('.')) walk(join(p, n)); }
    else if ((STYLES.has(extname(p)) || MARKUP.has(extname(p))) && !/\.min\./.test(p) && !own(p)) files.push(p);
  };
  (paths.length ? paths : ['.']).forEach(walk);
  const known = names(read(here('orbital.css'))), found = [];
  for (const f of files) if (STYLES.has(extname(f)) || /<style|--ob-/.test(read(f))) { const n = names(read(f)); if (STYLES.has(extname(f)) || extname(f) !== '.md') { if (STYLES.has(extname(f)) || /<style/.test(read(f))) n.classes.forEach(c => known.classes.add(c)); n.tokens.forEach(t => known.tokens.add(t)); } }

  for (const file of files) {
    const text = read(file), lines = text.split('\n'), sheet = STYLES.has(extname(file)), prose = /\.mdx?$/.test(file);
    let style = sheet, fence = false, comment = false;
    lines.forEach((raw, i) => {
      if (prose && /^\s*```/.test(raw)) { fence = !fence; return; }
      if (prose && !fence) { /* in a document, only code and exact names count */
        for (const m of raw.matchAll(/`\.?((?:--)?ob-[a-z][\w-]*)`/g)) { const list = m[1].startsWith('--') ? known.tokens : known.classes; if (!list.has(m[1])) found.push({ file: relative('.', file) || file, line: i + 1, column: m.index + 1, level: 'error', rule: 'unknown-name', message: `${m[1]} does not exist` }); }
        return;
      }
      if (/<style[\s>]/.test(raw)) style = true;
      if (raw.includes('orbital-ignore') || lines[i - 1]?.includes('orbital-ignore-next')) return;
      let line = raw.replace(/\/\*[\s\S]*?\*\//g, m => ' '.repeat(m.length));
      if (comment) { const end = line.indexOf('*/'); if (end < 0) return; line = ' '.repeat(end + 2) + line.slice(end + 2); comment = false; }
      const start = line.indexOf('/*'); if (start >= 0 && (style || sheet)) { comment = true; line = line.slice(0, start); }
      const add = (level, rule, message, at) => found.push({ file: relative('.', file) || file, line: i + 1, column: Math.max(0, at) + 1, level, rule, message });

      for (const m of line.matchAll(/var\(\s*(--ob-[\w-]+)/g)) if (!known.tokens.has(m[1])) { const n = near(m[1], known.tokens); add('error', 'unknown-token', `${m[1]} does not exist${n ? `. Did you mean ${n}?` : ''}`, m.index); }
      for (const [text, from] of classText(line)) for (const m of text.matchAll(/[^\s"'`,()?${}[\]]+/g)) {
        const c = m[0], bare = c.split(':').pop();
        if (/^ob-[a-z]/.test(c) && !c.endsWith('-') && !known.classes.has(c)) { const n = near(c, known.classes); add('error', 'unknown-class', `.${c} does not exist${n ? `. Did you mean .${n}?` : ''}`, from + m.index); }
        for (const [re, level, rule, message] of TAILWIND) if (re.test(bare)) add(level, rule, `${bare}: ${message}`, from + m.index);
      }
      const css = style ? [[line, 0]] : [...line.matchAll(/\bstyle\s*=\s*"([^"]*)"/g)].map(m => [m[1], m.index + m[0].indexOf('"') + 1]);
      const onBlack = /--ob-black|data-ob=['"]?dark/.test(line); /* a neon is lettering there */
      for (const [part, from] of css) for (const m of part.matchAll(/(?:^|[;{\s"])([a-z-]+)\s*:\s*([^;{}]+)(?=[;}]|$)/g)) for (const [prop, bad, level, rule, message] of CSS_RULES) if (prop.test(m[1]) && bad(m[2].trim()) && !(onBlack && rule === 'neon-text')) add(level, rule, message, from + m.index + m[0].indexOf(m[1]));
      if (!style) for (const m of line.matchAll(/\b(borderRadius|boxShadow|letterSpacing|outline|background|backgroundImage|color)\s*:\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`|(\d+))/g)) { const prop = m[1].replace(/[A-Z]/g, c => '-' + c.toLowerCase()), v = m[2] ?? m[3] ?? m[4] ?? `${m[5]}${m[5] === '0' ? '' : 'px'}`; for (const [re, bad, level, rule, message] of CSS_RULES) if (re.test(prop) && bad(v.trim())) add(level, rule, message, m.index); }
      if (/<\/style>/.test(raw) && !sheet) style = false;
    });
  }
  const errors = found.filter(f => f.level === 'error').length, warnings = found.length - errors;
  if (flags.includes('--json')) console.log(JSON.stringify({ version: pkg.version, files: files.length, errors, warnings, found }, null, 2));
  else {
    let last; for (const f of found) { if (f.file !== last) console.log(`\n${last = f.file}`); console.log(`  ${f.line}:${f.column}  ${f.level}  ${f.message}  (${f.rule})`); }
    console.log(`${found.length ? '\n' : ''}${files.length} files read. ${errors} errors, ${warnings} warnings.${files.length ? ' This reads the code only: open the page, press Tab through it, and look at it in both themes.' : ''}`);
  }
  process.exitCode = errors ? 1 : 0;
}

({ guide: () => guide(args[0]), init, copy: () => copy(args[0]), inline, check: () => check(args), '--version': () => console.log(pkg.version) }[command] || (() => { console.log(HELP); if (command && !['help', '--help', '-h'].includes(command)) process.exitCode = 2; }))();
