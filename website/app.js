/* AppFlow docs site — router + markdown renderer. SPDX-License-Identifier: MIT */
(function () {
  'use strict';

  var SITE = new URL('.', document.baseURI);            // .../website/
  var ROOT = new URL('../', SITE);                      // repository root
  var GROUP_ORDER = ['Start here', 'Web playbook', 'Knowledge', 'Templates', 'Plugins', 'Website', 'Other'];

  var els = {
    sidebar: document.getElementById('sidebar'),
    hero: document.getElementById('hero'),
    doc: document.getElementById('doc'),
    notfound: document.getElementById('notfound'),
    missing: document.getElementById('missing-path'),
    search: document.getElementById('search'),
    results: document.getElementById('search-results'),
    menuBtn: document.getElementById('menu-btn')
  };

  var pages = [];
  var currentPath = null;

  init();

  function init() {
    fetch(new URL('pages.json', SITE))
      .then(function (r) { return r.json(); })
      .then(function (data) { pages = data; buildSidebar(); })
      .catch(function () { pages = []; });
    window.addEventListener('hashchange', route);
    els.menuBtn.addEventListener('click', function () {
      var open = els.sidebar.classList.toggle('open');
      els.menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    els.search.addEventListener('input', onSearch);
    els.search.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = els.results.querySelector('a');
        if (first) { first.click(); e.preventDefault(); }
      } else if (e.key === 'Escape') { hideResults(); }
    });
    document.addEventListener('click', function (e) {
      if (!els.results.contains(e.target) && e.target !== els.search) hideResults();
      if (window.innerWidth <= 860 &&
          els.sidebar.classList.contains('open') &&
          !els.sidebar.contains(e.target) &&
          e.target !== els.menuBtn) {
        els.sidebar.classList.remove('open');
      }
    });
    route();
  }

  /* ---------- routing ---------- */

  function route() {
    var raw = location.hash.replace(/^#/, '');          // "/FILE.md" | "/FILE.md#anchor" | ""
    var seg = raw.split('#');
    var path = decodeURIComponent((seg[0] || '').replace(/^\//, ''));
    var anchor = seg[1] ? decodeURIComponent(seg[1]) : null;

    if (!path) { showHero(); return; }
    hideHero();

    if (path === currentPath && anchor) { scrollToAnchor(anchor); return; }
    load(path, anchor);
  }

  function showHero() {
    currentPath = null;
    els.hero.hidden = false;
    els.doc.hidden = true;
    els.notfound.hidden = true;
    document.title = 'AppFlow — Phone-First Indie Playbook';
    setActive(null);
    closeMenu();
    window.scrollTo(0, 0);
  }

  function hideHero() { els.hero.hidden = true; }

  function showDoc() {
    els.doc.hidden = false;
    els.notfound.hidden = true;
  }

  async function load(path, anchor) {
    showDoc();
    els.doc.innerHTML = '<p class="crumbs"><a href="#/">home</a> / ' + esc(path) + '</p><p>Loading…</p>';
    closeMenu();
    try {
      var res = await fetch(new URL(path, ROOT));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var text = await res.text();
      text = stripFrontmatter(text);
      var html = render(text);
      els.doc.innerHTML = '<p class="crumbs"><a href="#/">home</a> / ' + esc(path) + '</p>' + html;
      currentPath = path;
      fixLinks(path);
      addHeadingIds(path);
      document.title = (pageTitle(path) || path) + ' — AppFlow';
      setActive(path);
      if (anchor) scrollToAnchor(anchor); else window.scrollTo(0, 0);
    } catch (e) {
      currentPath = path;
      els.doc.hidden = true;
      els.notfound.hidden = false;
      els.missing.textContent = path;
      document.title = 'Not found — AppFlow';
      setActive(path);
    }
  }

  /* ---------- rendering ---------- */

  function stripFrontmatter(text) {
    return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  }

  function render(text) {
    var m = window.marked;
    if (!m) return '<pre>' + esc(text) + '</pre>';
    var out = m.parse ? m.parse(text, { gfm: true, breaks: false }) : m(text);
    return out;
  }

  function fixLinks(path) {
    var docBase = new URL(path, ROOT);
    /* images resolve against the markdown file's directory, not the page URL */
    Array.prototype.forEach.call(els.doc.querySelectorAll('img[src]'), function (img) {
      var src = img.getAttribute('src');
      if (!src || /^(https?:|data:|\/)/.test(src)) return;
      try { img.src = new URL(src, docBase).href; } catch (e) { /* leave */ }
    });
    var links = els.doc.querySelectorAll('a[href]');
    Array.prototype.forEach.call(links, function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#') {
        if (href && href.length > 1) a.href = '#/' + path + '#' + href.slice(1);
        return;
      }
      var u;
      try { u = new URL(href, docBase); } catch (e) { return; }
      if (/^https?:$/.test(u.protocol)) {
        var rootPath = ROOT.pathname;
        if (u.pathname.slice(0, rootPath.length) === rootPath && /\.md$/.test(u.pathname)) {
          var rel = decodeURIComponent(u.pathname.slice(rootPath.length));
          a.setAttribute('href', '#/' + rel + (u.hash || ''));
        } else {
          a.target = '_blank';
          a.rel = 'noopener';
        }
      } else if (u.protocol === 'mailto:') {
        /* leave */
      } else {
        a.href = u.href; /* images and other assets resolve against the repo root */
      }
    });
  }

  function addHeadingIds(path) {
    var seen = {};
    var heads = els.doc.querySelectorAll('h2, h3, h4');
    Array.prototype.forEach.call(heads, function (h) {
      var base = slug(h.textContent);
      var id = base, i = 1;
      while (seen[id]) { id = base + '-' + (++i); }
      seen[id] = true;
      h.id = id;
      if (h.tagName !== 'H4') {
        var a = document.createElement('a');
        a.className = 'anchor';
        a.href = '#/' + path + '#' + id;
        a.textContent = '#';
        a.setAttribute('aria-label', 'Link to this section');
        h.appendChild(a);
      }
    });
  }

  function slug(s) {
    return s.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  }

  function scrollToAnchor(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  }

  /* ---------- sidebar ---------- */

  function buildSidebar() {
    els.sidebar.innerHTML = '';
    GROUP_ORDER.forEach(function (g) {
      var items = pages.filter(function (p) { return p.nav && p.group === g; });
      if (!items.length) return;
      var h = document.createElement('h2');
      h.textContent = g;
      els.sidebar.appendChild(h);
      items.forEach(function (p) {
        var a = document.createElement('a');
        a.href = '#/' + p.path;
        a.textContent = p.title;
        a.dataset.path = p.path;
        els.sidebar.appendChild(a);
      });
    });
  }

  function setActive(path) {
    Array.prototype.forEach.call(els.sidebar.querySelectorAll('a'), function (a) {
      a.classList.toggle('active', a.dataset.path === path);
    });
  }

  function closeMenu() { els.sidebar.classList.remove('open'); }

  /* ---------- search ---------- */

  function onSearch() {
    var q = els.search.value.trim().toLowerCase();
    if (q.length < 2) { hideResults(); return; }
    var hits = pages.filter(function (p) {
      return p.title.toLowerCase().indexOf(q) !== -1 || p.path.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 10);
    if (!hits.length) { hideResults(); return; }
    els.results.innerHTML = hits.map(function (p) {
      return '<li><a href="#/' + p.path + '"><span class="grp">' + esc(p.group) +
             '</span><br>' + esc(p.title) + '</a></li>';
    }).join('');
    els.results.hidden = false;
    Array.prototype.forEach.call(els.results.querySelectorAll('a'), function (a) {
      a.addEventListener('click', hideResults);
    });
  }

  function hideResults() { els.results.hidden = true; }

  /* ---------- utils ---------- */

  function pageTitle(path) {
    for (var i = 0; i < pages.length; i++) if (pages[i].path === path) return pages[i].title;
    return null;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
})();
