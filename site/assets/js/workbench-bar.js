// Workbench bar: the thin navy strip at the top and bottom of every project page.
// Load it with one line on any page:
//   <script src="<path to site root>/assets/js/workbench-bar.js" data-project="<slug>" defer></script>
// It reads projects.json from the site root, so the number, stage, rev and
// "next project" stay correct without touching the project page itself.
(function () {
  'use strict';
  const me = document.currentScript;
  if (!me) return;
  const slug = me.dataset.project;
  const base = me.src.replace(/assets\/js\/workbench-bar\.js(\?.*)?$/, '');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');

  const MARK = '<svg width="22" height="22" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#F4F6F9" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M42 12 H28 Q12 12 12 28 V72 Q12 88 28 88 H42 Z M42 27 H24 V40 M42 73 H24 V60"/><path transform="translate(100 0) scale(-1 1)" d="M42 12 H28 Q12 12 12 28 V72 Q12 88 28 88 H42 Z M42 27 H24 V40 M42 73 H24 V60"/><path d="M42 50 H58"/></g></svg>';

  const CSS = `
.wb-bar,.wb-foot{all:initial;display:block;background:#141A26;color:#8C95A6;font-family:Inter,system-ui,sans-serif;position:relative;z-index:10}
.wb-bar{border-bottom:1px solid rgba(255,255,255,.12)}
.wb-foot{border-top:1px solid rgba(255,255,255,.12)}
.wb-in{max-width:1440px;margin:0 auto;padding:0 24px;min-height:52px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 24px;box-sizing:border-box}
.wb-foot .wb-in{padding-top:14px;padding-bottom:14px}
.wb-g{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px}
.wb-m{font:11px/1.4 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
.wb-bar a,.wb-foot a{color:#A3ABBA;text-decoration:none}
.wb-bar a:hover,.wb-foot a:hover{color:#FFFFFF}
.wb-home{display:flex;align-items:center;gap:10px;color:#F4F6F9 !important;font:500 12px/1 Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.wb-strong{color:#E6E9EF}`;

  function ensureHead() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    if (!document.querySelector('link[href*="JetBrains+Mono"]')) {
      const f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&display=swap';
      document.head.appendChild(f);
    }
    if (!document.querySelector('link[rel~="icon"]')) {
      const ic = document.createElement('link');
      ic.rel = 'icon'; ic.type = 'image/svg+xml'; ic.href = base + 'favicon.svg';
      document.head.appendChild(ic);
    }
  }

  function mount(data) {
    const list = (data && data.projects) || [];
    const i = list.findIndex((p) => p.slug === slug);
    const p = list[i];
    const next = i >= 0 && list.length > 1 ? list[(i + 1) % list.length] : null;
    const nextHref = next ? (next.page && next.page.kind === 'themed' ? base + 'projects/' + encodeURIComponent(next.slug) + '/' : base + 'project.html?p=' + encodeURIComponent(next.slug)) : '';
    const name = (data && data.site && data.site.name) || 'Workbench';

    const bar = document.createElement('header');
    bar.className = 'wb-bar';
    bar.setAttribute('aria-label', name);
    bar.innerHTML = `<div class="wb-in">
      <div class="wb-g"><a class="wb-home" href="${base}" aria-label="${esc(name)} home">${MARK}${esc(name)}</a><a class="wb-m" href="${base}#index">← All projects</a></div>
      ${p ? `<div class="wb-g wb-m"><span>No. ${pad(i + 1)} — ${esc(p.title)}</span><span class="wb-strong">${esc(p.stage)}</span>${p.rev ? `<span>Rev ${esc(p.rev)}</span>` : ''}</div>` : ''}
    </div>`;
    document.body.insertBefore(bar, document.body.firstChild);

    const foot = document.createElement('footer');
    foot.className = 'wb-foot';
    foot.innerHTML = `<div class="wb-in wb-m"><a href="${base}#index">← Back to the ${esc(name)} index</a>${next ? `<a href="${nextHref}">Next: No. ${pad((i + 1) % list.length + 1)} — ${esc(next.title)} →</a>` : ''}</div>`;
    document.body.appendChild(foot);

    if (p && document.title.indexOf(name) === -1) document.title = document.title + ' — ' + name;
  }

  function start() {
    ensureHead();
    fetch(base + 'projects.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then(mount);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
