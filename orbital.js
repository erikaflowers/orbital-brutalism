/* Orbital Brutalism behavior: the keyboard and focus work that CSS cannot do, for the parts where the
 * browser has no element of its own. No dependencies. Load it once, any way you like.
 *
 * It listens on the document and reads the markup at the moment of use, so parts that a framework adds,
 * changes or removes later work without any setup.
 *
 *   data-ob-menu      on the button that opens a menu. aria-controls names the menu.
 *   .ob-tabs          with role="tablist" and role="tab" buttons. aria-controls names each panel.
 *   data-ob-tip       on a control. aria-describedby or aria-labelledby names its .ob-tip.
 *   .ob-toolbar       with role="toolbar". One Tab stop; arrows move inside it.
 *   data-ob-manual    on .ob-tabs or .ob-toolbar: hands off, another library already does this one.
 *   data-ob-dialog    on a button. Its value is the id of a <dialog>. data-ob-close closes from inside.
 *   data-ob-sort      on a <table> whose sortable headers hold a <button>. Not for rows a framework renders.
 *   aria-disabled     on an .ob-btn: it can be found and read, and a press does nothing.
 *   OB.toast(text)    says something. The second argument is a state: done, stop, you, working.
 *
 * Loaded as <script src=".../orbital.js"> in a page without the styles, it brings orbital.css with it.
 *
 * Patterns follow the WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/ */
(() => {
  if (typeof document === 'undefined' || globalThis.OB) return; /* on a server, or loaded twice */
  const VERSION = '1.0.0', root = document.documentElement;

  const src = document.currentScript?.src || '';
  if (/\/orbital\.js(\?|$)/.test(src) && !getComputedStyle(root).getPropertyValue('--ob-ground')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = src.replace(/orbital\.js(?=\?|$)/, 'orbital.css'); link.setAttribute('blocking', 'render');
    document.head.append(link);
  }

  const all = (s, r = document) => [...r.querySelectorAll(s)], byId = id => id ? document.getElementById(id) : null;
  const up = (e, s) => e.target instanceof Element ? e.target.closest(s) : null;
  const put = (el, name, value) => { if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); };
  const hide = (el, on) => { if (el.hidden !== on) el.hidden = on; };

  /* Arrow keys through a list of controls. */
  const step = (items, e, axis) => {
    const now = items.indexOf(document.activeElement), n = items.length, y = axis === 'y';
    if (!n || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === (y ? 'ArrowDown' : 'ArrowRight')) return items[(now + 1) % n];
    if (e.key === (y ? 'ArrowUp' : 'ArrowLeft')) return items[(now - 1 + n) % n];
    if (e.key === 'Home') return items[0];
    if (e.key === 'End') return items[n - 1];
  };
  /* Only one of them is in the Tab order. */
  const rove = (items, to) => items.forEach(i => put(i, 'tabindex', i === to ? 0 : -1));

  /* ── Menu ── */
  const menuOf = button => byId(button.getAttribute('aria-controls'));
  const buttonOf = menu => all('[data-ob-menu]').find(b => b.getAttribute('aria-controls') === menu.id);
  const itemsOf = menu => all('[role^="menuitem"]', menu).filter(i => !i.disabled);
  const openMenu = (button, last) => { const menu = menuOf(button); if (!menu) return; hide(menu, false); put(button, 'aria-expanded', true); itemsOf(menu).at(last ? -1 : 0)?.focus(); };
  const closeMenu = (button, back) => { const menu = button && menuOf(button); if (!menu || menu.hidden) return; hide(menu, true); put(button, 'aria-expanded', false); if (back) button.focus(); };
  let typed = '', typing;
  const seek = (items, key) => {
    clearTimeout(typing); typed += key.toLowerCase(); typing = setTimeout(() => { typed = ''; }, 500);
    const now = items.indexOf(document.activeElement), want = /^(.)\1+$/.test(typed) ? typed[0] : typed; /* the same letter again means the next match */
    return [...items.slice(now + 1), ...items.slice(0, now + 1)].find(i => i.textContent.trim().toLowerCase().startsWith(want));
  };

  /* ── Tabs and toolbars ── */
  const TABS = '.ob-tabs[role="tablist"]:not([data-ob-manual])', BAR = '.ob-toolbar[role="toolbar"]:not([data-ob-manual])';
  const tabsOf = list => all('[role="tab"]', list).filter(t => t.closest('.ob-tabs') === list && !t.disabled);
  const pickTab = (list, tab) => {
    const items = tabsOf(list);
    items.forEach(t => { put(t, 'aria-selected', t === tab); const panel = byId(t.getAttribute('aria-controls')); if (panel) hide(panel, t !== tab); });
    rove(items, tab);
  };
  const toolsOf = bar => all('button, a[href], input, select', bar).filter(t => !t.disabled);
  const typable = 'input:not([type="checkbox"], [type="radio"], [type="button"]), textarea, select, [contenteditable]';

  /* ── Tooltip ── WCAG 1.4.13: Escape puts it away, the pointer can move onto it, and it stays until you leave. */
  let tipHost, tipTimer;
  const tipOf = host => `${host.getAttribute('aria-describedby') || ''} ${host.getAttribute('aria-labelledby') || ''}`.split(/\s+/).map(byId).find(b => b?.matches('.ob-tip, [role="tooltip"]'));
  const hideTip = () => { clearTimeout(tipTimer); tipTimer = 0; const box = tipHost && tipOf(tipHost); if (box) hide(box, true); tipHost = null; };
  const showTip = host => { clearTimeout(tipTimer); tipTimer = 0; if (tipHost && tipHost !== host) hideTip(); const box = tipOf(host); if (box) { hide(box, false); tipHost = host; } };
  const leaveTip = () => { if (tipHost && !tipTimer && !tipHost.matches(':focus-visible')) tipTimer = setTimeout(hideTip, 150); };

  const sort = button => {
    const table = button.closest('table'), heads = all('thead th', table), th = button.closest('th'), col = th.cellIndex, asc = th.getAttribute('aria-sort') !== 'ascending';
    const value = tr => tr.cells[col].dataset.value ?? tr.cells[col].textContent.trim();
    heads.forEach(h => { if (h.querySelector('button')) put(h, 'aria-sort', h === th ? (asc ? 'ascending' : 'descending') : 'none'); });
    [...table.tBodies[0].rows].sort((a, b) => value(a).localeCompare(value(b), undefined, { numeric: true }) * (asc ? 1 : -1)).forEach(tr => table.tBodies[0].append(tr));
  };

  /* ── Listening ── */
  /* First, before anyone else hears it: a button that is off does nothing. */
  document.addEventListener('click', e => { if (up(e, '.ob-btn[aria-disabled="true"]')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  document.addEventListener('click', e => {
    let el;
    if ((el = up(e, '[data-ob-menu]'))) menuOf(el)?.hidden ? openMenu(el) : closeMenu(el, true);
    else if ((el = up(e, '[role^="menuitem"]'))) { const menu = el.closest('[role="menu"]'); if (menu) closeMenu(buttonOf(menu), true); }
    if ((el = up(e, '[role="tab"]')) && el.closest(TABS)) pickTab(el.closest(TABS), el);
    if ((el = up(e, '[data-ob-close]'))) el.closest('dialog')?.close(el.dataset.obClose);
    if ((el = up(e, '[data-ob-dialog]'))) { const box = byId(el.dataset.obDialog); if (box && !box.open) { box.returnValue = ''; box.showModal(); } } /* the browser traps focus, closes on Escape and gives focus back. An old answer is cleared, so Escape never repeats it */
    if ((el = up(e, 'table[data-ob-sort] thead th button'))) sort(el);
  });

  document.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Escape' && tipHost) hideTip();
    let el, to;
    if ((el = up(e, '[role="menu"]')) && buttonOf(el)) {
      const items = itemsOf(el);
      if ((to = step(items, e, 'y'))) { e.preventDefault(); to.focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(buttonOf(el), true); }
      else if (e.key === 'Tab') closeMenu(buttonOf(el), true); /* back to the button first, so Tab goes on from there */
      else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) seek(items, e.key)?.focus();
    } else if ((el = up(e, '[data-ob-menu]')) && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); openMenu(el, e.key === 'ArrowUp'); }
    else if (up(e, '[role="tab"]') && (el = up(e, TABS))) {
      if ((to = step(tabsOf(el), e, el.getAttribute('aria-orientation') === 'vertical' ? 'y' : 'x'))) { e.preventDefault(); to.focus(); to.click(); }
    } else if ((el = up(e, BAR)) && !up(e, typable)) {
      if ((to = step(toolsOf(el), e, el.getAttribute('aria-orientation') === 'vertical' ? 'y' : 'x'))) { e.preventDefault(); to.focus(); }
    }
  }, true);

  document.addEventListener('focusin', e => {
    let el = up(e, BAR);
    if (el && toolsOf(el).includes(e.target)) rove(toolsOf(el), e.target);
    if ((el = up(e, '[data-ob-tip]'))?.matches(':focus-visible')) showTip(el);
  });
  document.addEventListener('focusout', e => { if (tipHost && e.target === tipHost) hideTip(); });
  document.addEventListener('pointerover', e => { const host = up(e, '[data-ob-tip]') || up(e, '.ob-pop')?.querySelector('[data-ob-tip]'); host ? showTip(host) : leaveTip(); });
  root.addEventListener('pointerleave', leaveTip);
  document.addEventListener('pointerdown', e => all('[data-ob-menu][aria-expanded="true"]').forEach(b => { if (!b.contains(e.target) && !menuOf(b)?.contains(e.target)) closeMenu(b, false); }));

  /* ── Resting state ── Sets what has to be right before anyone touches a part. Safe to run again and again. */
  const settle = () => {
    all('[data-ob-menu]').forEach(b => { const menu = menuOf(b); if (menu) all('[role^="menuitem"]', menu).forEach(i => put(i, 'tabindex', -1)); });
    all(TABS).forEach(list => { const items = tabsOf(list); if (items.length) pickTab(list, items.find(t => t.getAttribute('aria-selected') === 'true') || items[0]); });
    all(BAR).forEach(bar => { const items = toolsOf(bar); if (items.length && items.filter(i => i.tabIndex === 0).length !== 1) rove(items, items[0]); });
  };
  let waiting = false;
  const soon = () => { if (!waiting) { waiting = true; queueMicrotask(() => { waiting = false; settle(); }); } };
  new MutationObserver(soon).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-selected', 'disabled'] });
  settle();

  /* ── Toast ── No timer: it stays until someone puts it away (WCAG 2.2.1). It never takes focus. */
  const toast = (text, state = 'done') => {
    let region = document.querySelector('.ob-toasts');
    const box = document.createElement('div'), mark = document.createElement('i'), words = document.createElement('span'), shut = document.createElement('button'), from = document.activeElement;
    box.className = 'ob-toast'; mark.className = `ob-state is-${state}`; mark.setAttribute('aria-hidden', 'true'); words.textContent = text;
    shut.className = 'ob-btn is-tight'; shut.type = 'button'; shut.textContent = 'Dismiss';
    shut.addEventListener('click', () => { box.remove(); if (from?.isConnected) from.focus(); });
    box.append(mark, words, shut);
    const add = () => { region.append(box); while (region.children.length > 3) region.firstElementChild.remove(); };
    if (region) add();
    else { /* a screen reader has to see the region empty first, or it may miss the first message */
      region = document.createElement('div'); region.className = 'ob-toasts'; region.setAttribute('role', 'status'); region.setAttribute('aria-label', 'Messages');
      document.body.append(region); setTimeout(add, 150);
    }
    return box;
  };

  globalThis.OB = { version: VERSION, toast, settle };
})();
