// Workbench home page: renders the stats, index, stages, log and contact
// sections from projects.json. No framework, no build step.
(function () {
  'use strict';

  const STAGES = [
    { name: 'Concept', left: 0, width: 25, text: 'An idea worth writing down. A problem statement, a sketch and a rough idea of what it would take. Nothing is built yet.' },
    { name: 'Prototype', left: 25, width: 25, text: 'Something runs, on a bench or in an emulator. The goal is to learn whether the idea holds up, not to make it pretty.' },
    { name: 'Build', left: 50, width: 30, text: 'Committed. Real architecture, real users in mind, and work happening most weeks.' },
    { name: 'Shipped', left: 80, width: 20, text: 'In daily use. It still changes, but each change gets a revision in the log.' }
  ];
  const NEUTRAL = ['#141A26', '#EDEFF3'];
  const MARK = '<svg width="56" height="56" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#F4F6F9" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M42 12 H28 Q12 12 12 28 V72 Q12 88 28 88 H42 Z M42 24 H22 V38 H34 M42 76 H22 V62 H34"/><path transform="translate(100 0) scale(-1 1)" d="M42 12 H28 Q12 12 12 28 V72 Q12 88 28 88 H42 Z M42 24 H22 V38 H34 M42 76 H22 V62 H34"/><path d="M42 50 H58"/></g></svg>';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');

  const state = { filter: 'All', stage: 0, hover: null };
  let site = {}, projects = [], log = [];

  function href(p) {
    return p.page && p.page.kind === 'themed' ? 'projects/' + encodeURIComponent(p.slug) + '/' : 'project.html?p=' + encodeURIComponent(p.slug);
  }
  const themed = (p) => !!(p.page && p.page.kind === 'themed');

  function renderStats() {
    const count = (s) => projects.filter((p) => p.stage === s).length;
    const stats = [
      ['On the bench', projects.length, 'projects', 'Agents, hardware, apps and concepts, from first sketch to daily use.'],
      ['In build', count('Build'), 'active', 'Committed work with real architecture behind it, moving most weeks.'],
      ['Shipped', count('Shipped'), 'in use', 'Running every day and still getting revisions.']
    ];
    $('stats').innerHTML = stats.map(([l, v, u, t]) =>
      `<div class="stat"><div class="mono" style="color: var(--on-navy-mute)">${esc(l)}</div><div class="num"><b>${v}</b><span>${esc(u)}</span></div><p>${esc(t)}</p></div>`).join('');
  }

  function renderFilters() {
    $('filters').innerHTML = ['All'].concat(STAGES.map((s) => s.name)).map((k) =>
      `<button class="mono" type="button" data-filter="${esc(k)}" aria-pressed="${k === state.filter}">${esc(k)}</button>`).join('');
  }

  function renderRows() {
    const shown = projects.filter((p) => state.filter === 'All' || p.stage === state.filter);
    $('count').textContent = `${shown.length} of ${projects.length} projects`;
    $('rows').innerHTML = shown.map((p) => `
      <a class="row${p.slug === state.hover ? ' is-on' : ''}" href="${href(p)}" data-slug="${esc(p.slug)}">
        <span class="mono" style="color: var(--ink-mute)">${pad(p.no)}</span>
        <span><span class="t">${esc(p.title)}</span><span class="ty mono">${esc(p.type)}</span></span>
        <span class="s">${esc(p.summary)}</span>
        <span class="st mono">${esc(p.stage)}</span>
        <span class="pg mono"><i style="background: ${esc(p.accent || '#141A26')}"></i>${themed(p) ? 'Themed page' : 'Workbench page'}</span>
      </a>`).join('');
  }

  function renderPreview() {
    const p = projects.find((x) => x.slug === state.hover) || projects[0];
    if (!p) return;
    const img = p.thumb
      ? `<img class="pv-img" src="${esc(p.thumb)}" alt="${esc(p.title)}" loading="lazy">`
      : `<div class="pv-none">${MARK}<span class="mono">No pictures yet</span></div>`;
    const sw = (p.swatches || NEUTRAL).map((c) => `<span style="background: ${esc(c)}"></span>`).join('');
    $('preview').innerHTML = `
      <div class="pv-meta mono"><span>Preview</span><span>No. ${pad(p.no)}</span></div>
      <div class="pv-card"><div class="pv-line" style="background: ${esc(p.accent || '#141A26')}"></div>${img}</div>
      <div><div class="pv-title">${esc(p.title)}</div><div class="pv-theme mono">${esc(p.themeName || 'Standard Workbench page')}</div></div>
      <div class="swatches">${sw}</div>
      <a class="cta mono" href="${href(p)}">${themed(p) ? 'Open the project page' : 'Open the Workbench page'}<span>→</span></a>`;
  }

  function renderStages() {
    $('stage-rows').innerHTML = STAGES.map((s, i) => {
      const n = projects.filter((p) => p.stage === s.name).length;
      return `<button class="stage-row" type="button" data-stage="${i}" aria-pressed="${i === state.stage}">
        <span class="mono" style="color: var(--on-navy-mute)">${pad(i + 1)}</span>
        <span><span class="n">${esc(s.name)}</span><span class="mono" style="display: block; margin-top: 4px; color: var(--on-navy-mute)">${n} projects</span></span>
        <span class="track"><span style="left: ${s.left}%; width: ${s.width}%"></span><b style="left: ${s.left}%"></b></span>
      </button>`;
    }).join('');
    const s = STAGES[state.stage];
    const items = projects.filter((p) => p.stage === s.name);
    const share = projects.length ? Math.round(items.length / projects.length * 100) : 0;
    $('stage-detail').innerHTML = `
      <div><div class="mono" style="color: var(--on-navy-mute)">Stage ${pad(state.stage + 1)}</div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div>
      <div><div class="mono" style="color: var(--on-navy-mute)">In this stage</div>${items.map((p) => `<div class="item"><a href="${href(p)}" style="text-decoration: none">${esc(p.title)}</a></div>`).join('') || '<div class="item" style="color: var(--on-navy-mute)">Nothing here right now</div>'}</div>
      <div><div class="big">${items.length}</div><div class="mono" style="margin-top: 8px; color: var(--on-navy-mute)">Projects at this stage</div><div class="big" style="margin-top: 40px">${share}%</div><div class="mono" style="margin-top: 8px; color: var(--on-navy-mute)">Of the whole bench</div></div>`;
  }

  function renderLog() {
    $('log-rows').innerHTML = log.map((l) =>
      `<div class="log-row"><span class="mono" style="color: var(--ink-mute)">${esc(l.date)}</span><span class="lt">${esc(l.title)}</span><span class="lx">${esc(l.text)}</span></div>`).join('');
  }

  function renderContact() {
    $('links').innerHTML = (site.links || []).map((l) =>
      `<a href="${esc(l.href)}"><span>${esc(l.label)}</span><span class="mono">${esc(l.kind)}</span></a>`).join('');
    $('owner').innerHTML = `<span>© ${esc(site.year)} ${esc(site.owner)}</span><span>${esc(site.location)}</span>`;
  }

  function bind() {
    $('filters').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;
      state.filter = b.dataset.filter;
      renderFilters(); renderRows();
    });
    const hover = (e) => {
      const r = e.target.closest('.row');
      if (!r || r.dataset.slug === state.hover) return;
      state.hover = r.dataset.slug;
      document.querySelectorAll('#rows .row').forEach((x) => x.classList.toggle('is-on', x === r));
      renderPreview();
    };
    $('rows').addEventListener('mouseover', hover);
    $('rows').addEventListener('focusin', hover);
    $('stage-rows').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-stage]');
      if (!b) return;
      state.stage = Number(b.dataset.stage);
      renderStages();
    });
  }

  fetch('projects.json', { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error('projects.json: HTTP ' + r.status); return r.json(); })
    .then((data) => {
      site = data.site || {};
      projects = (data.projects || []).map((p, i) => Object.assign({ no: i + 1 }, p));
      log = data.log || [];
      const first = projects.find(themed) || projects[0];
      state.hover = first ? first.slug : null;
      renderStats(); renderFilters(); renderRows(); renderPreview(); renderStages(); renderLog(); renderContact();
      bind();
    })
    .catch((err) => {
      console.error(err);
      $('rows').innerHTML = '<p style="padding: 28px">The project list could not be loaded. If you opened this file directly, serve the folder instead (see README).</p>';
    });
})();
