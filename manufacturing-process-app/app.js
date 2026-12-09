(function () {
  'use strict';
  const data = window.PROCESS_DATA || [];
  const home = document.getElementById('home-view');
  const detail = document.getElementById('detail-view');
  const grid = document.getElementById('process-grid');
  const query = document.getElementById('process-search');
  const intro = document.getElementById('process-intro');
  const detailContent = document.getElementById('detail-content');
  const breadcrumb = document.getElementById('breadcrumb');
  let activeId = null;
  let returnFocus = null;

  const initials = {
    'sheet-metal':'SM', machining:'CNC', casting:'CAST', moulding:'POLY', additive:'3D',
    joining:'JOIN', forging:'FORGE', composites:'FIBRE', finishing:'FINISH'
  };

  function decode(value) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = String(value || '');
    return textarea.value.replace(/\\+\s*$/gm, '').replace(/\\/g, '');
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function inline(value) {
    let s = escapeHtml(decode(value).trim());
    s = s.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
    return s;
  }
  function splitColumns(line) {
    return decode(line).trim().split(/\s{2,}/).map(s => s.trim()).filter(Boolean);
  }
  function renderMarkdown(source) {
    const lines = decode(source).replace(/\r/g, '').split('\n');
    let html = '', paragraph = [], listType = null, listItems = [], methodCards = [];
    const flushParagraph = () => {
      if (paragraph.length) { html += '<p>' + paragraph.map(inline).join(' ') + '</p>'; paragraph = []; }
    };
    const flushList = () => {
      if (listType && listItems.length) html += '<' + listType + '>' + listItems.map(x => '<li>' + inline(x) + '</li>').join('') + '</' + listType + '>';
      listType = null; listItems = [];
    };
    const flushMethods = () => {
      if (!methodCards.length) return;
      html += '<div class="method-grid">' + methodCards.map(f => '<article class="method-card"><strong>' + inline(f[0]) + '</strong><p>' + inline(f.slice(1).join(' · ')) + '</p></article>').join('') + '</div>';
      methodCards = [];
    };
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { flushParagraph(); flushList(); flushMethods(); continue; }
      if (/^\*\*\s*\\?\*?Pictures/i.test(line) || /Insert some industry tricks/i.test(line)) continue;
      let m = line.match(/^([-*])\s+(.+)/);
      if (m) {
        flushParagraph(); flushMethods();
        if (listType !== 'ul') { flushList(); listType = 'ul'; }
        listItems.push(m[2]); continue;
      }
      m = line.match(/^(\d+)\.\s+(.+)/);
      if (m) {
        flushParagraph(); flushList();
        const cols = splitColumns(m[2]);
        if (cols.length >= 3) { methodCards.push(cols); }
        else { flushMethods(); if (listType !== 'ol') { flushList(); listType = 'ol'; } listItems.push(m[2]); }
        continue;
      }
      flushList(); flushMethods(); paragraph.push(line);
    }
    flushParagraph(); flushList(); flushMethods();
    return html;
  }
  function imageMarkup(process, cssClass) {
    return '<div class="' + cssClass + '"><img src="./images/' + escapeHtml(process.image) + '" alt="' + escapeHtml(process.alt) + '" loading="lazy"><div class="image-placeholder" aria-hidden="true"><span>' + escapeHtml(initials[process.id] || 'AMIC') + '</span></div></div>';
  }
  function buildCards(filter='') {
    const q = filter.trim().toLowerCase();
    const matches = data.filter(p => (p.title + ' ' + p.short + ' ' + p.id).toLowerCase().includes(q));
    grid.innerHTML = matches.map(p => '<button class="process-card" type="button" data-process="' + p.id + '" aria-label="Explore ' + escapeHtml(p.title) + '">' +
      imageMarkup(p,'card-image') + '<span class="card-copy"><span class="card-number">Process ' + String(data.indexOf(p)+1).padStart(2,'0') + '</span><span class="card-title"><span class="card-heading">' + escapeHtml(p.title) + '</span><span class="card-description">' + escapeHtml(p.short) + '</span></span><span class="card-action"><span>Explore process</span><span aria-hidden="true">→</span></span></span></button>').join('');
    document.getElementById('no-results').hidden = matches.length > 0;
    grid.querySelectorAll('.card-image img').forEach(img => img.addEventListener('error', () => img.parentElement.classList.add('missing'), {once:true}));
    grid.querySelectorAll('[data-process]').forEach(button => button.addEventListener('click', () => openProcess(button.dataset.process, button)));
  }
  function renderRows(rows, kind) {
    if (!rows || !rows.length) return '<p>Details will be added here.</p>';
    return '<div class="data-grid">' + rows.map(row => {
      const label = row[0] || '';
      const mid = row[1] || '';
      const end = row[2] || '';
      const middleLabel = kind === 'dfm' ? 'Why it matters' : 'Impact on cost';
      const finalLabel = kind === 'dfm' ? 'DfM recommendation' : 'Cost-reduction approach';
      return '<article class="data-card"><h4>' + inline(label) + '</h4><p><span class="label">' + middleLabel + '</span>' + inline(mid) + '</p><p><span class="label">' + finalLabel + '</span>' + inline(end) + '</p></article>';
    }).join('') + '</div>';
  }
  function renderReferences(refs) {
    return '<ul class="references">' + refs.map(r => '<li><a href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(r.title) + ' ↗</a></li>').join('') + '</ul>';
  }
  function makeDetail(p) {
    const n = data.indexOf(p) + 1;
    const overviewHtml = renderMarkdown(p.overview);
    const exampleHtml = renderMarkdown(p.example);
    const costNotesHtml = renderMarkdown(p.costNotes);
    const keyNoteHtml = renderMarkdown(p.keyNote);
    const tips = (p.tips || []).map(t => '<li>' + escapeHtml(t) + '</li>').join('');
    return '<header class="detail-heading"><p class="eyebrow">Process ' + String(n).padStart(2,'0') + ' of ' + data.length + '</p><h1 tabindex="-1" id="detail-title">' + escapeHtml(p.title) + '</h1><p>' + escapeHtml(p.short) + '</p></header>' +
      '<div class="detail-banner" aria-label="Process image">' + imageMarkup(p,'detail-image') + '</div>' +
      '<div class="detail-sections">' +
      '<details class="content-section" open><summary>' + escapeHtml(p.overviewLabel || 'How it works') + '</summary><div class="section-body">' + overviewHtml + '</div></details>' +
      '<details class="content-section"><summary>Design for Manufacture considerations <span class="count">' + (p.dfm||[]).length + ' design points</span></summary><div class="section-body"><p>These choices affect how reliably the component can be made and verified.</p>' + renderRows(p.dfm,'dfm') + '</div></details>' +
      '<details class="content-section"><summary>Cost drivers <span class="count">' + (p.cost||[]).length + ' factors</span></summary><div class="section-body">' + renderRows(p.cost,'cost') + (costNotesHtml ? '<div class="cost-note">' + costNotesHtml + '</div>' : '') + '</div></details>' +
      '<details class="content-section"><summary>Example and key note</summary><div class="section-body"><div class="example-box">' + (exampleHtml || '<p>No example provided.</p>') + '</div>' + (keyNoteHtml ? '<div class="key-note">' + keyNoteHtml + '</div>' : '') + '</div></details>' +
      '<details class="content-section"><summary>Practical DfM tips and tricks</summary><div class="section-body"><p>These tips are prompts for early design review. Confirm limits with the supplier and the exact process route.</p><ol class="tips-list">' + tips + '</ol></div></details>' +
      '<details class="content-section"><summary>Further guidance and sources</summary><div class="section-body"><p>Professional guidance used to shape the practical tips:</p>' + renderReferences(p.references || []) + '</div></details>' +
      '</div>';
  }
  function openProcess(id, trigger) {
    const p = data.find(x => x.id === id);
    if (!p) return;
    if (trigger) returnFocus = trigger;
    activeId = id;
    if (location.hash !== '#' + id) history.pushState(null, '', location.pathname + location.search + '#' + id);
    showActive();
  }
  function showActive() {
    const id = location.hash.slice(1);
    const p = data.find(x => x.id === id);
    if (!p) {
      activeId = null; detail.hidden = true; home.hidden = false;
      if (returnFocus && document.contains(returnFocus)) returnFocus.focus({preventScroll:true});
      return;
    }
    activeId = id; home.hidden = true; detail.hidden = false; breadcrumb.textContent = 'Manufacturing processes  /  ' + p.title;
    detailContent.innerHTML = makeDetail(p);
    detailContent.querySelectorAll('.detail-image img').forEach(img => img.addEventListener('error', () => img.parentElement.classList.add('missing'), {once:true}));
    const i = data.indexOf(p), prev = data[(i + data.length - 1) % data.length], next = data[(i + 1) % data.length];
    const prevButton = document.getElementById('previous-process'), nextButton = document.getElementById('next-process');
    prevButton.querySelector('strong').textContent = prev.title; nextButton.querySelector('strong').textContent = next.title;
    prevButton.onclick = () => openProcess(prev.id); nextButton.onclick = () => openProcess(next.id);
    detailContent.querySelector('#detail-title').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'auto'});
  }
  function closeDetail() { history.pushState(null,'',location.pathname + location.search); showActive(); }

  // The first source block includes this shared process-selection introduction.
  const sharedIntro = data[0] && data[0].intro ? data[0].intro : '';
  intro.innerHTML = renderMarkdown(sharedIntro.replace(/^\*\*Choosing the Correct Manufacturing Process:\*\*/,'').trim());
  buildCards();
  query.addEventListener('input', e => buildCards(e.target.value));
  document.getElementById('back-home').addEventListener('click', closeDetail);
  document.getElementById('close-detail').addEventListener('click', closeDetail);
  window.addEventListener('hashchange', showActive);
  window.addEventListener('popstate', showActive);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && activeId) closeDetail(); });
  showActive();
})();
