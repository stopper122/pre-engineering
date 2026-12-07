/* Category tabs for Mr. Brown's class resource pages.
   Every <section> that has an <h2> heading becomes a tab, named after that heading, so students
   pick a category instead of scrolling. Anything that is not such a section (header, help box,
   footer) stays on screen above/below the tabs.

   - The chosen tab is kept in the address (page.html#solidworks) and on this device, so links,
     bookmarks, refresh and the Back button come back to the same tab.
   - Works with access/guard.js: when every card in a section is turned off, guard.js hides that
     section and its tab disappears too. A tab's number shows how many tools are in it right now.
   - Last tab "All" shows every section at once (old long page).

   Static pages: just load this file (<script src="access/tabs.js?v=1" defer></script>).
   Pages that draw their own HTML (final-practice.html): add data-tabs-manual to the script tag,
   then call PETabs.mount(container) after drawing.
   To add a category: add a new <section> with an <h2>. It gets a tab automatically. */
(function () {
  'use strict';
  var ALL = 'all';
  var css = '' +
    '.pe-tabs{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;gap:6px;scrollbar-width:thin;' +
      'margin:0 -16px;padding:10px 16px;background:var(--bg,#f8f6f3);border-bottom:2px solid var(--line,#e2dcd4);' +
      '-webkit-overflow-scrolling:touch}' +
    '.pe-tabs button{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;font:inherit;font-weight:700;font-size:.95rem;' +
      'padding:8px 14px;border-radius:999px;border:2px solid var(--line,#e2dcd4);background:var(--surface,#fff);' +
      'color:var(--ink,#1d1a16);cursor:pointer;white-space:nowrap;line-height:1.2}' +
    '.pe-tabs button:hover{border-color:var(--accent,#c4501a)}' +
    '.pe-tabs button:focus-visible{outline:3px solid var(--accent,#c4501a);outline-offset:2px}' +
    '.pe-tabs button[aria-selected="true"]{background:var(--accent,#c4501a);border-color:var(--accent,#c4501a);color:var(--surface,#fff)}' +
    '.pe-tabs .n{font-size:.75rem;min-width:1.6em;padding:1px 6px;border-radius:999px;background:var(--accent-soft,#fbe8dd);color:var(--accent,#c4501a);text-align:center}' +
    '.pe-tabs button[aria-selected="true"] .n{background:rgba(255,255,255,.25);color:inherit}' +
    '.pe-tabs .all{margin-left:auto;font-weight:500;color:var(--muted,#5c564e)}' +
    '@media (max-width:640px){.pe-tabs{flex-wrap:nowrap;overflow-x:auto}}' +
    '[data-pe-tab][hidden],.pe-tabs [hidden]{display:none!important}' +
    '@media (prefers-reduced-motion: no-preference){[data-pe-tab]:not([hidden]){animation:peTabIn .18s ease-out}}' +
    '@keyframes peTabIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}';

  function addCss() {
    if (document.getElementById('pe-tabs-css')) return;
    var s = document.createElement('style');
    s.id = 'pe-tabs-css'; s.textContent = css;
    document.head.appendChild(s);
  }
  function slug(t) {
    return (t || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'tab';
  }
  function storeKey() { return 'peTabs:' + location.pathname; }
  function fromHash() { return decodeURIComponent((location.hash || '').replace(/^#/, '')).toLowerCase(); }
  function remember(id) {
    try { localStorage.setItem(storeKey(), id); } catch (e) {}
    try { history.replaceState(history.state, '', location.pathname + location.search + '#' + id); } catch (e) { location.hash = id; }
  }
  // Hidden by access control (guard.js sets display:none on the section itself).
  function accessHidden(sec) { return sec.style.display === 'none'; }
  function countCards(sec) {
    var cards = sec.querySelectorAll('.card');
    var n = 0;
    for (var i = 0; i < cards.length; i++) if (cards[i].style.display !== 'none') n++;
    return cards.length ? n : null;
  }

  var current = null;

  function mount(root) {
    root = root || document.querySelector('.wrap') || document.body;
    var old = root.querySelector(':scope > .pe-tabs');
    if (old) old.remove();
    var secs = Array.prototype.filter.call(root.querySelectorAll(':scope > section'), function (s) { return s.querySelector('h2'); });
    if (secs.length < 2) return null;
    addCss();

    var used = {};
    var tabs = secs.map(function (sec) {
      var title = sec.getAttribute('data-tab-title') || sec.querySelector('h2').textContent.trim();
      var id = sec.getAttribute('data-tab') || sec.id || slug(title);
      if (used[id]) id += '-' + (++used[id]); else used[id] = 1;
      sec.setAttribute('data-pe-tab', id);
      sec.setAttribute('role', 'tabpanel');
      sec.id = sec.id || 'tab-' + id;
      return { id: id, title: title, sec: sec };
    });

    var nav = document.createElement('nav');
    nav.className = 'pe-tabs';
    nav.setAttribute('role', 'tablist');
    nav.setAttribute('aria-label', 'Categories');
    function mk(t, all) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('data-id', t.id);
      if (all) { b.className = 'all'; b.textContent = 'Show all'; }
      else {
        b.textContent = t.title;
        b.setAttribute('aria-controls', t.sec.id);
        t.sec.setAttribute('aria-labelledby', 'tabbtn-' + t.id);
        b.id = 'tabbtn-' + t.id;
        var n = document.createElement('span'); n.className = 'n'; b.appendChild(n); t.badge = n;
      }
      b.addEventListener('click', function () { select(t.id, true); });
      t.btn = b;
      nav.appendChild(b);
    }
    tabs.forEach(function (t) { mk(t); });
    var allTab = { id: ALL, title: 'Show all' };
    mk(allTab, true);
    root.insertBefore(nav, secs[0]);

    function visible() { return tabs.filter(function (t) { return !accessHidden(t.sec); }); }
    function refresh() {
      tabs.forEach(function (t) {
        var off = accessHidden(t.sec);
        t.btn.hidden = off;
        var n = countCards(t.sec);
        t.badge.textContent = n == null ? '' : n;
        t.badge.hidden = n == null;
      });
      var v = visible();
      allTab.btn.hidden = v.length < 2;
      if (v.length < 2 && current === ALL) current = null;
      if (current !== ALL && !v.some(function (t) { return t.id === current; })) select(null, false);
    }
    function select(id, user) {
      var v = visible();
      if (id !== ALL && !v.some(function (t) { return t.id === id; })) id = v.length ? v[0].id : ALL;
      current = id;
      tabs.concat([allTab]).forEach(function (t) {
        var on = t.id === id;
        t.btn.setAttribute('aria-selected', on ? 'true' : 'false');
        t.btn.tabIndex = on ? 0 : -1;
        if (t.sec) t.sec.hidden = !(on || id === ALL);
      });
      if (user) {
        remember(id);
        var cur = allTab.btn.getAttribute('aria-selected') === 'true' ? allTab.btn : nav.querySelector('[aria-selected="true"]');
        if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        // Keep the tab bar in view when the page was scrolled down.
        var before = nav.previousElementSibling;
        var top = before ? before.getBoundingClientRect().bottom + window.scrollY : 0;
        if (window.scrollY > top) window.scrollTo(0, top);
      }
    }
    // Arrow keys move between tabs (standard tab keyboard pattern).
    nav.addEventListener('keydown', function (e) {
      var btns = Array.prototype.filter.call(nav.querySelectorAll('button'), function (b) { return !b.hidden; });
      var i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : null;
      if (j == null) return;
      e.preventDefault();
      var b = btns[(j + btns.length) % btns.length];
      b.focus(); b.click();
    });

    var want = fromHash(), saved = null;
    try { saved = localStorage.getItem(storeKey()); } catch (e) {}
    var known = function (x) { return x && (x === ALL || tabs.some(function (t) { return t.id === x; })); };
    select(known(want) ? want : known(current) ? current : known(saved) ? saved : null, false);
    refresh();
    api._refresh = refresh;
    api._select = function (id) { if (known(id)) select(id, false); };
    return nav;
  }

  var api = window.PETabs = { mount: mount, _refresh: function () {}, _select: function () {} };

  // Access control finished (it may have hidden cards or whole sections): update tabs + counts.
  window.addEventListener('peaccess', function () { setTimeout(function () { api._refresh(); }, 0); });
  window.addEventListener('hashchange', function () { api._select(fromHash()); });

  var me = document.currentScript;
  var manual = me && me.hasAttribute('data-tabs-manual');
  if (!manual) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(); });
    else mount();
  }
})();
