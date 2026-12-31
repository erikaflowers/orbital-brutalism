/* The specimen page only: display settings, live readouts, X-ray, contrast, tokens and the self checks.
 * What the parts themselves need is in orbital.js, which loads after this file. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const keep = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window: the setting lasts for this visit */ } };

/* ── Code samples: taken from the part beside them, before any script touches it ── */
const copyable = (box, text) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'ob-btn is-tight copy'; b.textContent = 'Copy';
  if (box.dataset.for) b.setAttribute('aria-label', `Copy the HTML for ${box.dataset.for}`);
  b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); OB.toast('Copied'); } catch { OB.toast('Your browser did not allow copying. Select the text instead.', 'stop'); } });
  box.append(b);
};
$$('.part').forEach(part => {
  const lines = $('[data-demo]', part).innerHTML.replace(/^\s*\n|\s+$/g, '').split('\n'), dent = Math.min(...lines.filter(l => l.trim()).map(l => l.search(/\S/)));
  const code = lines.map(l => l.slice(dent)).join('\n').replace(/=""/g, ''), box = $('[data-code]', part), name = $('.part-title', part).firstChild.textContent.trim().toLowerCase();
  box.dataset.for = name;
  box.innerHTML = `<pre class="ob-code" tabindex="0" role="region" aria-label="HTML for ${name}"><code>${esc(code)}</code></pre>`;
  copyable(box, code);
});
$$('.codebox').forEach(box => { box.dataset.for = 'loading the system'; copyable(box, $('code', box).textContent); });

/* ── What assistive tech is given: role, name, state ── */
const LAND = { HEADER: 'banner', NAV: 'navigation', MAIN: 'main', FOOTER: 'contentinfo' };
const TYPE = { checkbox: 'checkbox', radio: 'radio', search: 'searchbox', text: 'textbox' };
const roleOf = el => {
  const own = el.getAttribute('role'); if (own) return own;
  const t = el.tagName;
  if (LAND[t]) return (t === 'HEADER' || t === 'FOOTER') && el.closest('main, article, section, nav') ? '' : LAND[t];
  if (/^H[1-6]$/.test(t)) return 'heading';
  return { BUTTON: 'button', A: el.hasAttribute('href') ? 'link' : '', INPUT: TYPE[el.type] || '', SELECT: 'combobox', TEXTAREA: 'textbox', DIALOG: 'dialog', TABLE: 'table', FIELDSET: 'group', DETAILS: 'group', SUMMARY: 'disclosure', UL: 'list', OL: 'list', TH: el.scope === 'row' ? 'rowheader' : 'columnheader', IMG: 'img', FIGURE: 'figure', OUTPUT: 'status' }[t] || '';
};
const shown = el => { const modal = $('dialog:modal'); return el.checkVisibility({ visibilityProperty: true }) && !el.closest('[aria-hidden="true"], [inert]') && (!modal || modal.contains(el)); };
const BLOCK = /^(P|DIV|LI|H[1-6]|DT|DD|TD|TH|TR)$/;
const words = (node, forced) => {
  if (node.nodeType === 3) return node.parentElement && getComputedStyle(node.parentElement).textTransform === 'uppercase' ? node.textContent.toUpperCase() : node.textContent;
  if (node.nodeType !== 1 || (!forced && (node.getAttribute('aria-hidden') === 'true' || !node.checkVisibility({ visibilityProperty: true })))) return '';
  const label = node.getAttribute('aria-label') || (node.tagName === 'IMG' && node.alt); if (label) return ` ${label} `;
  const inner = [...node.childNodes].map(n => words(n, forced)).join('');
  return BLOCK.test(node.tagName) || getComputedStyle(node).position === 'absolute' ? ` ${inner} ` : inner;
};
const tidy = s => s.replace(/\s+/g, ' ').trim();
const refs = (el, attr) => (el.getAttribute(attr) || '').split(/\s+/).filter(Boolean).map(id => document.getElementById(id));
const nameOf = el => {
  const by = refs(el, 'aria-labelledby').filter(Boolean); if (by.length) return tidy(by.map(e => words(e, true)).join(' '));
  if (el.getAttribute('aria-label')) return tidy(el.getAttribute('aria-label'));
  if (el.labels?.length) return tidy([...el.labels].map(l => words(l)).join(' '));
  if (el.tagName === 'IMG') return el.alt;
  if (el.tagName === 'TABLE' && el.caption) return tidy(words(el.caption));
  if (el.tagName === 'FIELDSET') return tidy(words($('legend', el) || el));
  if (/^(button|link|heading|tab|menuitem|tooltip|disclosure|columnheader|rowheader)$/.test(roleOf(el))) return tidy(words(el));
  return el.title || '';
};
const stateOf = el => {
  const out = [], a = n => el.getAttribute(n), role = roleOf(el);
  if (role === 'heading') out.push(`level ${el.tagName[1]}`);
  if (/^(checkbox|switch|radio)$/.test(role)) out.push(role === 'switch' ? (el.checked ? 'on' : 'off') : el.checked ? 'checked' : 'not checked');
  if (a('aria-pressed')) out.push(a('aria-pressed') === 'true' ? 'pressed' : 'not pressed');
  if (role === 'disclosure') out.push(el.parentElement.open ? 'expanded' : 'collapsed');
  if (a('aria-expanded')) out.push(a('aria-expanded') === 'true' ? 'expanded' : 'collapsed');
  if (a('aria-selected')) out.push(a('aria-selected') === 'true' ? 'selected' : 'not selected');
  if (a('aria-haspopup')) out.push('opens a menu');
  if (a('aria-current')) out.push('current');
  if (role === 'columnheader' && a('aria-sort')) out.push(a('aria-sort') === 'none' ? 'not sorted' : `sorted ${a('aria-sort')}`);
  if (el.required) out.push('required');
  if (a('aria-invalid') === 'true') out.push('invalid');
  if (a('aria-disabled') === 'true' || el.disabled) out.push('unavailable');
  if (role === 'dialog' && el.matches(':modal')) out.push('modal');
  if (role === 'meter') out.push(a('aria-valuetext'));
  if (/^(textbox|searchbox)$/.test(role) && el.value) out.push(`holds “${el.value}”`);
  return out;
};
const NOTED = /^(button|link|checkbox|switch|radio|textbox|searchbox|combobox|group|tablist|tab|tabpanel|menu|menuitem|dialog|img|tooltip|meter|status|table|disclosure|region|columnheader|list|heading)$/;
const readout = (host, list) => {
  list.replaceChildren(...$$('*', host).filter(el => NOTED.test(roleOf(el)) && shown(el) && !(el.tagName === 'DETAILS')).map(el => {
    const li = document.createElement('li'), name = nameOf(el), state = stateOf(el), about = tidy(refs(el, 'aria-describedby').filter(Boolean).map(e => words(e, true)).join(' '));
    li.innerHTML = `<em>${roleOf(el)}</em>${name ? ` <b>“${esc(name)}”</b>` : ''}${state.length ? ` <span class="st">${esc(state.join(', '))}</span>` : ''}${about ? ` <em>described by</em> “${esc(about)}”` : ''}`;
    if (el === document.activeElement) { li.classList.add('now'); li.insertAdjacentHTML('beforeend', ' <b>has focus</b>'); }
    return li;
  }));
};
const readouts = $$('.part').map(part => {
  const host = $('[data-demo]', part), list = $('[data-heard]', part); let due;
  const go = () => { cancelAnimationFrame(due); due = requestAnimationFrame(() => readout(host, list)); };
  new MutationObserver(go).observe(host, { subtree: true, childList: true, attributes: true, characterData: true });
  ['input', 'change', 'focusin', 'focusout'].forEach(t => host.addEventListener(t, go));
  $$('details', host).forEach(d => d.addEventListener('toggle', go));
  return go;
});
addEventListener('load', () => readouts.forEach(go => go()));

/* ── Display settings ── */
const panel = $('#display-panel'), opener = $('#display'), dark = matchMedia('(prefers-color-scheme: dark)');
const picked = name => $(`input[name="${name}"]:checked`, panel).value;
const pick = (name, value) => { $(`input[name="${name}"][value="${value}"]`, panel).checked = true; };
const apply = () => {
  const theme = picked('theme'), still = picked('motion') === 'still', sight = picked('sight');
  root.dataset.ob = theme === 'system' ? (dark.matches ? 'dark' : 'light') : theme;
  if (picked('contrast') === 'more') root.dataset.obContrast = 'more'; else delete root.dataset.obContrast;
  if (still) root.dataset.obMotion = 'still'; else delete root.dataset.obMotion;
  root.style.fontSize = picked('text') === '100' ? '' : `${picked('text')}%`;
  for (const el of [$('main'), $('.foot-band')]) el.className = el.className.replace(/\s*see-\w+/g, '') + (sight === 'off' ? '' : ` see-${sight}`);
  ratios(); pairUp(); xray.draw();
};
opener.addEventListener('click', () => { const open = panel.hidden; panel.hidden = !open; opener.setAttribute('aria-expanded', open); });
$('.bar').addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; opener.setAttribute('aria-expanded', 'false'); opener.focus(); } });
panel.addEventListener('change', e => { if (e.target.name === 'theme') keep('ob-theme', e.target.value === 'system' ? null : e.target.value); apply(); });
dark.addEventListener('change', apply);
$('#reset').addEventListener('click', () => { ['theme:system', 'contrast:system', 'motion:system', 'text:100', 'sight:off'].forEach(s => pick(...s.split(':'))); keep('ob-theme', null); if (xray.on) xray.flip(); apply(); OB.toast('Display is back to your system settings'); });

new ResizeObserver(() => root.style.setProperty('--bar', `${$('.bar').offsetHeight}px`)).observe($('.bar'));

/* ── X-ray: draws what the readouts say, over the whole page ── */
const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex]';
const inTabOrder = el => el.tabIndex >= 0 && !el.disabled && shown(el) && !(el.type === 'radio' && el.name && !el.checked);
const layer = $('#xray-layer');
const xray = {
  on: false, items: [],
  collect() {
    let n = 0; this.items = [];
    for (const el of $$('body *')) {
      if (el.closest('#xray-layer, .ob-skip, svg') || !shown(el)) continue;
      const role = roleOf(el), name = nameOf(el);
      if (/^(banner|navigation|main|contentinfo)$/.test(role) || (role === 'dialog' && el.open)) this.items.push([el, 'land', name ? `${role}: ${name}` : role]);
      else if (role === 'heading') this.items.push([el, 'head', el.tagName.toLowerCase()]);
      else if (el.matches(FOCUSABLE) && inTabOrder(el)) this.items.push([el, 'ctl', `${++n} ${role || 'stop'}${name && name !== tidy(el.innerText || '') ? `: ${name}` : ''}`]); /* a name that is already on screen is not said twice */
      else if (role === 'img') this.items.push([el, 'pic', name]);
    }
  },
  draw(fresh = true) {
    if (!this.on) return;
    if (fresh) this.collect();
    const bits = [], bar = $('.bar'), barHeight = Math.max(0, bar.getBoundingClientRect().bottom);
    for (const [el, kind, text] of this.items) {
      const r = (kind === 'ctl' && el.closest('.ob-options label') || el).getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
      const roof = el.closest('.bar') || el.closest('dialog, .ob-toasts') ? 0 : barHeight; if (r.bottom < roof + 4) continue;
      const box = document.createElement('div'), tag = document.createElement('span');
      box.className = kind + (kind === 'ctl' && el.matches('a:not(.ob-btn, .brand)') ? ' beside' : ''); tag.textContent = text;
      const top = kind === 'land' || r.top < roof ? Math.max(r.top, roof + 2) : r.top, bottom = kind === 'land' ? Math.min(r.bottom, innerHeight) : r.bottom;
      box.style.cssText = `left:${r.left - 2}px;top:${top - 2}px;width:${r.width + 4}px;height:${bottom - top + 4}px`;
      box.append(tag); bits.push(box);
    }
    layer.replaceChildren(...bits);
  },
  flip() {
    this.on = !this.on; $('#xray').setAttribute('aria-pressed', this.on); $('[data-xray]').textContent = this.on ? 'Turn off X-ray' : 'Turn on X-ray';
    if (this.on) this.draw(); else layer.replaceChildren();
  },
};
$('#xray').addEventListener('click', () => xray.flip()); $('[data-xray]').addEventListener('click', () => xray.flip());
let tick; const redraw = fresh => { if (!xray.on) return; cancelAnimationFrame(tick); tick = requestAnimationFrame(() => xray.draw(fresh)); };
addEventListener('scroll', () => redraw(false), { passive: true, capture: true }); new ResizeObserver(() => redraw(true)).observe(document.body);
['click', 'keyup', 'change'].forEach(t => document.addEventListener(t, () => redraw(true)));

/* ── Contents: say where you are ── */
const contents = $('.side details'), wide = matchMedia('(min-width: 1081px)'), fold = () => { contents.open = wide.matches; };
fold(); wide.addEventListener('change', fold);
contents.addEventListener('click', e => { if (e.target.closest('a') && !wide.matches) contents.open = false; });
const links = $$('.side a'), spots = links.map(a => $(a.hash)).filter(Boolean);
const here = () => { const now = spots.filter(s => s.getBoundingClientRect().top < 140).pop(); links.forEach(a => a.hash === `#${now?.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
addEventListener('scroll', here, { passive: true }); here();

/* ── Contrast, from the live tokens ── */
const probe = document.createElement('i'); probe.hidden = true; document.body.append(probe);
const token = (name, theme) => { probe.dataset.ob = theme; return getComputedStyle(probe).getPropertyValue(name).trim(); };
const rgb = c => c[0] === '#' ? [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g).map(Number);
const lum = c => { const v = rgb(c).slice(0, 3).map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const down = r => (Math.floor(r * 10) / 10).toFixed(1); /* never round a near miss up into a pass */
const SIGNALS = ['pink', 'green', 'orange', 'red', 'blue'];
function ratios() {
  const cell = (fg, bg) => { const r = ratio(fg, bg), v = r >= 4.5 ? 'Any text' : r >= 3 ? 'Shapes, 24px bold' : 'Never'; return `<td><span class="cell"><svg class="try" aria-hidden="true" width="36" height="26"><rect width="36" height="26" fill="${bg}"/><text x="18" y="18" text-anchor="middle" fill="${fg}">Aa</text></svg> <span>${down(r)} <b>${v}</b></span></span></td>`; };
  $('#ratios tbody').innerHTML = SIGNALS.map(n => { const c = token(`--ob-${n}`, 'light'); return `<tr><th scope="row">${n[0].toUpperCase() + n.slice(1)}</th>${cell('#000000', c)}${cell(c, '#000000')}${cell(c, '#FFFFFF')}${cell('#FFFFFF', c)}${cell(token(`--ob-${n}-ink`, 'light'), '#FFFFFF')}</tr>`; }).join('');
}
const PAIRS = ['black', 'white', ...SIGNALS, ...['light', 'dark'].flatMap(t => ['text-2', 'text-3', 'panel', 'hover', 'line', 'edge', ...SIGNALS.map(s => `${s}-ink`), ...SIGNALS.map(s => `${s}-wash`)].map(n => `${n}/${t}`))];
const fg = $('#fg'), bg = $('#bg');
[fg, bg].forEach((s, i) => { s.innerHTML = ['', '/light', '/dark'].map((g, k) => `<optgroup label="${['Both themes', 'Light', 'Dark'][k]}">${PAIRS.filter(p => g ? p.endsWith(g) : !p.includes('/')).map(p => `<option value="${p}">--ob-${p.split('/')[0]}</option>`).join('')}</optgroup>`).join(''); s.value = ['black', 'pink'][i]; s.addEventListener('change', pairUp); });
function pairUp() {
  const [a, b] = [fg, bg].map(s => { const [n, t] = s.value.split('/'); return token(`--ob-${n}`, t || 'light'); }), r = ratio(a, b), show = $('#pair-show');
  $('rect', show).setAttribute('fill', b); $('text', show).setAttribute('fill', a);
  $('#pair-out').innerHTML = `<b>${down(r)} to 1</b><br>${r >= 7 ? 'Any text, at the stricter AAA level too.' : r >= 4.5 ? 'Any text.' : r >= 3 ? 'Shapes, and bold text from 24px. Not small text.' : 'Not for text or for shapes that mean something.'}`;
}
$('#pairing').addEventListener('submit', e => e.preventDefault());

/* ── Demos that need a line of their own ── */
$$('[data-toast]').forEach(b => b.addEventListener('click', () => OB.toast(b.dataset.toast)));
$('[data-demo-form]').addEventListener('submit', e => {
  e.preventDefault();
  const f = $('#branch'), v = f.value.trim(), wrong = !v ? 'Give the branch a name.' : v === 'main' ? 'Main is protected. Pick a feature branch.' : '';
  $('#branch-error')?.remove(); f.removeAttribute('aria-invalid'); f.setAttribute('aria-describedby', 'branch-hint');
  if (!wrong) { OB.toast(`Created ${v}`); return; }
  f.insertAdjacentHTML('afterend', `<p class="ob-help is-stop" id="branch-error"><i class="ob-state is-stop" aria-hidden="true"></i>${wrong}</p>`);
  f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', 'branch-error branch-hint'); f.focus();
});
$$('.demo [aria-disabled="true"]').forEach(b => b.addEventListener('click', e => e.preventDefault()));

/* ── Tokens ── */
fetch('tokens.json').then(r => r.json()).then(data => {
  const EXT = 'design.zerovector.orbital-brutalism', css = t => t?.$extensions[EXT].value || '', all = { ...data.base, ...data.light };
  const show = t => t ? `<span class="chit">${t.$type === 'color' ? `<i style="background:${css(t)}"></i>` : ''}<code>${esc(css(t))}</code></span>` : '';
  const rows = Object.entries(all).map(([n, t]) => { const d = data.dark[n]; return { text: `--ob-${n} ${css(t)} ${css(d)} ${t.$description || ''}`.toLowerCase(), html: `<tr><th scope="row"><code>--ob-${n}</code></th><td>${show(t)}</td><td>${d ? show(d) : 'The same'}</td><td>${esc(t.$description || '')}</td></tr>` }; });
  const find = $('#find'), list = () => { const q = find.value.trim().toLowerCase(), hit = rows.filter(r => r.text.includes(q)); $('#token-table tbody').innerHTML = hit.map(r => r.html).join(''); $('#found').textContent = q ? `${hit.length} of ${rows.length} tokens` : `${rows.length} tokens`; };
  find.addEventListener('input', list); list();
}).catch(() => { $('#found').textContent = 'The list could not be loaded. Every token is in tokens.css.'; });

/* ── The page checks itself ── */
const solid = c => c && c !== 'transparent' && rgb(c)[3] !== 0;
const ground = el => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (solid(c)) return c; } return 'rgb(255, 255, 255)'; };
const say = el => tidy(nameOf(el) || el.textContent).slice(0, 40) || el.tagName.toLowerCase();
const CHECKS = [
  ['Every control has a name', () => { const c = $$(FOCUSABLE).filter(el => shown(el) && el.tabIndex >= 0 && el.id !== 'top'); return [c.length, 'controls', c.filter(el => !nameOf(el)).map(say)]; }],
  ['Every control is at least 24 by 24, or is a link inside a sentence', () => {
    const c = $$('a[href], button, input, select, textarea, summary').filter(shown).filter(el => !el.closest('.ob-skip'));
    return [c.length, 'controls', c.filter(el => { if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') return false; const r = (el.labels?.[0]?.contains(el) ? el.labels[0] : el).getBoundingClientRect(); return r.width < 24 || r.height < 24; }).map(say)];
  }],
  ['Text has enough contrast with what is behind it', () => {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set(), bad = [];
    while (walk.nextNode()) {
      const el = walk.currentNode.parentElement;
      if (!walk.currentNode.textContent.trim() || seen.has(el) || el.closest('[data-example], svg, script, style, #xray-layer, .ob-skip, .ob-sr, select, [aria-disabled="true"]') || !el.checkVisibility({ visibilityProperty: true })) continue;
      seen.add(el); const s = getComputedStyle(el), px = parseFloat(s.fontSize), big = px >= 24 || (px >= 18.66 && s.fontWeight >= 700), r = ratio(s.color, ground(el));
      if (r < (big ? 3 : 4.5)) bad.push(`${tidy(el.textContent).slice(0, 30)} (${down(r)})`);
    }
    return [seen.size, 'pieces of text', bad];
  }],
  ['Headings go down one level at a time, from a single h1', () => { const h = $$('h1, h2, h3, h4, h5, h6').filter(shown), bad = h.filter((el, i) => i && el.tagName[1] - h[i - 1].tagName[1] > 1); if (h.filter(el => el.tagName === 'H1').length !== 1) bad.push(document.body); return [h.length, 'headings', bad.map(say)]; }],
  ['Every id is used once, and every reference finds its target', () => { const ids = $$('[id]').map(el => el.id), bad = ids.filter((id, i) => ids.indexOf(id) !== i), r = ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls'].flatMap(a => $$(`[${a}]`).flatMap(el => el.getAttribute(a).split(/\s+/))), lost = r.filter(id => !document.getElementById(id)), hash = $$('a[href^="#"]').map(a => a.hash.slice(1)).filter(id => !document.getElementById(id)); return [ids.length + r.length, 'ids and references', [...bad, ...lost, ...hash]]; }],
  ['Pictures have a text alternative', () => { const p = $$('img, [role="img"]').filter(shown); return [p.length, 'pictures', p.filter(el => !nameOf(el)).map(el => el.className || el.tagName)]; }],
  ['The page does not scroll sideways at this width', () => [innerWidth, 'pixels wide', root.scrollWidth > innerWidth ? [`the page is ${root.scrollWidth} wide`] : []]],
];
$('#run').addEventListener('click', () => {
  const done = CHECKS.map(([title, fn]) => [title, ...fn()]), bad = done.filter(d => d[3].length).length;
  $('#results').innerHTML = done.map(([title, n, what, fails]) => `<li><i class="ob-state is-${fails.length ? 'stop' : 'done'}" role="img" aria-label="${fails.length ? 'Failed' : 'Passed'}"></i><b>${title}</b><span class="why">${n} ${what} looked at. ${fails.length ? `${fails.length} failed: ${esc(fails.slice(0, 6).join('; '))}` : 'None failed.'}</span></li>`).join('');
  $('#run-out').textContent = `${done.length - bad} of ${done.length} checks passed, in the ${root.dataset.ob} theme at ${innerWidth}px wide.`;
});

/* ── Stars: squares, from a fixed seed so the page always looks the same, and kept clear of the words ── */
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
$('#stars').innerHTML = Array.from({ length: 170 }, () => { const s = rnd() < .8 ? 2 : 4, c = rnd(), x = rnd() * 100, y = rnd() * 100; return x < 62 && y > 18 || y > 76 || innerWidth < 860 && y > 8 ? '' : `<rect x="${x.toFixed(2)}%" y="${y.toFixed(2)}%" width="${s}" height="${s}" fill="${c < .08 ? '#FF23FC' : c < .18 ? '#00FF80' : '#fff'}"/>`; }).join('');

/* ── The pictures under In use. They are inert, and each has its description beside it ── */
const row = (l, n, sub, st, x = '', cur) => `<div class="ob-row" ${cur ? 'aria-current="true"' : ''}><span class="face">${l}</span><span class="grow"><b>${n}</b><small>${sub}</small></span>${x}<i class="ob-state ${st}"></i></div>`;
const youChip = '<span class="ob-chip is-loud is-you">You</span>', btn = (t, c = '') => `<span class="ob-btn ${c}">${t}</span>`;
const list = pad => [['Needs you', [['N', 'Navigation', 'Do you want me to merge it?', 'is-you', pad ? youChip : '', !pad]]], ['Working', [['E', 'Engineering', 'Rebuilding the index', 'is-working'], ['C', 'Comms', 'Reading 14 messages', 'is-working']]], ['Quiet', [['K', 'Cargo', 'Manifest is up to date', 'is-done'], ['S', 'Sensors', 'Build failed at 13:51', 'is-stop'], ['A', 'Archive', 'Idle since Tuesday', 'is-idle'], ['P', 'Probe', 'Not reachable', 'is-off']]]].map(([g, r]) => `<div class="group"${pad ? ' style="padding:16px 16px 6px"' : ''}>${g}</div>${r.map(a => row(...a)).join('')}`).join('');
const composer = `<div class="ob-composer"><div style="display:block;min-height:44px;padding:10px 12px;color:var(--ob-text-3)">Reply to Navigation</div><div><span class="ob-meta">Return sends</span>${btn('Send', 'is-primary')}</div></div>`;
const talk = `<div class="ob-chat">
  <div class="ob-said is-you">Check the new heading against last night's plot, then tell me if we can dock on time.</div>
  <div><div class="ob-tool"><i class="ob-state is-done"></i><span class="grow">Read plot-0412.json and 5 more</span><span>14:02</span></div><div class="ob-tool"><i class="ob-state is-stop"></i><span class="grow">npm test: 2 failed, 38 passed</span><span>14:03</span></div></div>
  <div class="ob-said"><p>The heading holds. The two failures are old: they test a <code>dockAt()</code> call that was renamed last week. This fixes both.</p></div>
  <pre class="ob-diff"><span>export function approach(ship) {</span><span class="del">  return dockAt(ship.heading)</span><span class="add">  return dock(ship.heading, ship.speed)</span><span>}</span></pre>
  <div class="ob-said"><p>With that in, we dock at 16:40, <b>ten minutes early</b>. Do you want me to merge it?</p></div>
  <div class="line" style="gap:8px">${btn('Merge it', 'is-you')}${btn('Show the full diff')}</div>
</div>`;
const ic = ['<path d="M4 3l10 6-5 1-2 5z"/>', '<path d="M3 3h12v8l-4 4H3zM15 11h-4v4"/>', '<path d="M3 5h12M3 13h12M5 3v12M13 3v12"/>', '<path d="M3 15h6V3h6"/>', '<path d="M4 4h10M9 4v11"/>'];
const SCENES = {
  chat: t => `<div class="app" data-ob="${t}"><div class="side-bar" data-ob="dark"><div class="mark">Bridge</div>${list(false)}</div>
    <div class="mid"><div class="top"><div class="t">Navigation</div><div class="a"><span class="ob-chip is-loud is-you">Needs you</span>${btn('Files', 'is-tight')}</div></div><div class="talk">${talk}</div><div class="foot">${composer}</div></div>
    <div class="insp"><div class="h">Session</div><div class="pad"><dl class="kv"><dt>Project</dt><dd>approach</dd><dt>Branch</dt><dd>feature/dock</dd><dt>Running</dt><dd>1 h 12 min</dd></dl></div><div class="h">Context</div><div class="pad"><div class="ob-meter"><i style="width:58%"></i></div><p class="cap" style="font-size:.75rem">58% used</p></div>
    <div class="h">Queue</div>${['Plot the return leg', 'Rename the old call sites', 'Write the docking note'].map((x, i) => `<div class="ob-row" style="padding:8px 14px"><input type="checkbox" class="ob-check" ${i ? '' : 'checked'}><span class="grow">${x}</span></div>`).join('')}</div></div>`,
  phones: () => `<div class="phones"><div class="phone" data-ob="light"><div class="ptop"><div class="t">Bridge</div></div>${list(true)}</div><div class="phone" data-ob="dark"><div class="ptop"><div class="t">Navigation</div><div class="r"><span class="ob-chip is-loud is-you">Needs you</span></div></div><div style="flex:1;padding:16px">${talk}</div><div style="padding:10px">${composer}</div></div></div>`,
  board: t => `<div class="board ob-canvas" data-ob="${t}">
    <div class="abs" style="left:96px;top:56px;width:470px;height:400px;border:2px solid var(--ob-frame)"><div style="display:inline-block;background:var(--ob-ink);color:var(--ob-on-ink);padding:5px 14px 5px 12px;font:700 15px/1.3 var(--ob-font-display)">Approach plan</div></div>
    <svg class="abs" style="inset:0;width:100%;height:100%"><g fill="none" style="stroke:var(--ob-ink)" stroke-width="2"><path d="M290 190h70M440 262v52M520 190h210v60"/></g><g style="fill:var(--ob-ink)"><rect x="355" y="185" width="10" height="10"/><rect x="435" y="309" width="10" height="10"/><rect x="725" y="245" width="10" height="10"/></g></svg>
    <div class="ob-note" style="left:130px;top:120px;width:160px;height:140px;background:var(--ob-orange)"><b>What changed</b><br>The heading moved two degrees after the burn.</div>
    <div class="ob-note" style="left:362px;top:120px;width:160px;height:140px;background:var(--ob-green)"><b>What holds</b><br>Speed, fuel and the docking window.</div>
    <div class="ob-note" style="left:362px;top:316px;width:160px;height:110px"><b>Open</b><br>Who tells the station?</div>
    <div class="ob-picked" style="left:356px;top:310px;width:172px;height:122px"><i></i><i></i><i></i><i></i></div>
    <div class="ob-note" style="left:650px;top:252px;width:200px;height:130px;background:var(--ob-black);color:#fff;border-color:var(--ob-edge)"><b style="color:var(--ob-green)">Dock at 16:40</b><br>Ten minutes early, if the merge goes in.</div>
    <div class="abs" style="left:740px;top:372px"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 2l15 7-6 2-3 6z" fill="#00FF80" stroke="#000" stroke-width="1.5"/></svg><span class="ob-chip is-go" style="margin-left:2px">Navigation <i class="ob-state is-working" style="transform:scale(.8)"></i></span></div>
    <div class="abs ob-toolbar is-tall" style="left:20px;top:56px">${ic.map((p, i) => `<button aria-pressed="${!i}"><svg class="ob-icon">${p}</svg></button>`).join('')}</div></div>`,
};
$$('.scene').forEach(fig => {
  const kind = fig.dataset.scene, box = $('.scene-in', fig), set = $('.scene-set', fig), scroll = $('.scene-scroll', fig), name = $('h3', fig).textContent;
  const draw = t => { box.innerHTML = SCENES[kind](t); };
  const first = kind === 'board' ? 'dark' : 'light'; draw(first);
  if (set) { set.innerHTML = `<fieldset class="bare"><legend class="ob-sr">Theme for this picture: ${name}</legend><div class="ob-options">${['light', 'dark'].map(t => `<label><input type="radio" name="scene-${kind}" value="${t}"${t === first ? ' checked' : ''}>${t === 'light' ? 'Light' : 'Dark'}</label>`).join('')}</div></fieldset>`; set.addEventListener('change', e => draw(e.target.value)); }
  /* Only a picture wider than the window becomes a stop, so that the arrows can scroll it. */
  new ResizeObserver(() => { const over = scroll.scrollWidth > scroll.clientWidth + 1; for (const [k, v] of [['tabindex', '0'], ['role', 'region'], ['aria-label', `${name}, picture`]]) over ? scroll.setAttribute(k, v) : scroll.removeAttribute(k); }).observe(scroll);
});
/* The same for tables. */
$$('.tablewrap').forEach(w => new ResizeObserver(() => { const over = w.scrollWidth > w.clientWidth + 1 || w.scrollHeight > w.clientHeight + 1; over ? w.setAttribute('tabindex', '0') : w.removeAttribute('tabindex'); }).observe(w));

{ let t = root.dataset.ob, saved; try { saved = localStorage.getItem('ob-theme'); } catch { /* none */ } if (saved || new URLSearchParams(location.search).has('theme')) pick('theme', t); }
apply();
