/* opencall.js — renders an open-call page from window.PIXILNOISE_OPENCALL
   (settings file: assets/opencall/<id>.js). Reusable for future open calls:
   copy the settings file + the page shell, change the values.

   - Page:  <main id="opencall"> is filled in.
   - Other pages (e.g. EVENT): elements with [data-opencall-status] get the
     current status label.
   - Follows the site's JA / EN switch (pixilnoise:languagechange) and re-renders.
   - ?preview=open|closed|results|coming-soon shows another status without
     changing the settings (a PREVIEW mark is shown). */
(() => {
  'use strict';
  const C = window.PIXILNOISE_OPENCALL;
  if (!C) return;

  const STATUS = {
    'coming-soon': { code: 'COMING SOON', ja: '募集準備中', en: 'IN PREPARATION' },
    open: { code: 'OPEN', ja: '募集中', en: 'NOW ACCEPTING' },
    closed: { code: 'CLOSED', ja: '受付終了', en: 'SUBMISSIONS CLOSED' },
    results: { code: 'RESULTS', ja: '結果発表', en: 'RESULTS ANNOUNCED' }
  };
  const UI = {
    status: { ja: '募集ステータス', en: 'STATUS' },
    deadline: { ja: '応募締切', en: 'DEADLINE' },
    discord: { ja: 'DISCORDに参加', en: 'JOIN DISCORD' },
    discordOff: { ja: 'DISCORD 招待URL準備中', en: 'DISCORD INVITE COMING SOON' },
    form: { ja: '応募フォーム', en: 'ENTRY FORM' },
    formSoon: { ja: '応募フォーム 準備中', en: 'ENTRY FORM — COMING SOON' },
    formClosed: { ja: '応募受付は終了しました', en: 'ENTRIES CLOSED' },
    toReq: { ja: '募集要項を見る', en: 'VIEW REQUIREMENTS' },
    share: { ja: 'Xでシェア', en: 'SHARE ON X' },
    copy: { ja: 'URLをコピー', en: 'COPY LINK' },
    copied: { ja: 'コピーしました', en: 'COPIED' },
    tbc: { ja: '仮', en: 'TBC' },
    tba: 'TBA',
    tbaNote: { ja: '決まり次第、このページでお知らせします。', en: 'Will be announced on this page once decided.' },
    required: { ja: '必須', en: 'REQUIRED' },
    optional: { ja: '任意', en: 'OPTIONAL' },
    submitInfo: { ja: '提出時に必要となる情報', en: 'WHAT TO PREPARE' },
    draft: { ja: '草案 — 正式な募集開始までに内容が変更・追加される可能性があります。現時点では確定した規約ではありません。', en: 'DRAFT — these terms may change or be added to before submissions officially open. They are not final yet.' },
    draftTag: { ja: 'DRAFT / 草案', en: 'DRAFT' },
    preview: 'PREVIEW',
    resultsLink: { ja: '結果発表を見る', en: 'VIEW RESULTS' },
    backEvent: { ja: 'EVENTに戻る', en: 'BACK TO EVENT' },
    planned: { ja: '予定', en: 'PLANNED' },
    termsVersion: { ja: '規約バージョン', en: 'VERSION' },
    termsUpdated: { ja: '最終更新', en: 'LAST UPDATED' },
    sections: {
      about: { en: 'ABOUT', ja: '企画概要' },
      requirements: { en: 'REQUIREMENTS', ja: '募集要項' },
      schedule: { en: 'SCHEDULE', ja: 'スケジュール' },
      submit: { en: 'HOW TO SUBMIT', ja: '応募方法' },
      terms: { en: 'TERMS & RIGHTS', ja: '提出規約' },
      faq: { en: 'FAQ', ja: 'よくある質問' }
    }
  };

  const lang = () => (document.documentElement.dataset.lang === 'en' ? 'en' : 'ja');
  const t = (v) => (v == null ? null : typeof v === 'object' ? (v[lang()] ?? v.ja ?? v.en) : String(v));
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (v) => esc(t(v));

  const preview = (() => {
    const p = new URLSearchParams(location.search).get('preview');
    return p && STATUS[p] ? p : null;
  })();
  const status = preview || (STATUS[C.status] ? C.status : 'coming-soon');
  const invite = /^https:\/\/(discord\.gg|discord\.com\/invite)\/\S+$/i.test(C.discordInvite || '') ? C.discordInvite : '';
  const formUrl = /^https:\/\/\S+$/i.test(C.submitFormUrl || '') ? C.submitFormUrl : '';
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmtDate(d) {
    if (d == null || d === '') return null;
    if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d.replace(/-/g, '.');
    return t(d);
  }
  const deadline = () => {
    const item = (C.schedule || []).find(s => s.key === 'deadline');
    if (!item) return null;
    const d = fmtDate(item.date);
    return d && item.time ? `${d} ${item.time}` : d;
  };

  /* ---------- pieces ---------- */
  function statusChip(extra = '') {
    const s = STATUS[status];
    return `<span class="oc-status is-${status} ${extra}"><i aria-hidden="true"></i><b>${s.code}</b><small>${esc(s[lang()])}</small></span>`;
  }
  function discordBtn(cls = '') {
    if (invite) {
      return `<a class="oc-btn oc-btn-discord ${cls}" href="${esc(invite)}" target="_blank" rel="noopener noreferrer">${discordIcon()}<span>${T(UI.discord)}</span><em aria-hidden="true">↗</em></a>`;
    }
    return `<span class="oc-btn oc-btn-discord is-disabled ${cls}" role="link" aria-disabled="true">${discordIcon()}<span>${T(UI.discordOff)}</span></span>`;
  }
  function formBtn(cls = '') {
    const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5zM8.5 12h9v1.6h-9V12zm0 3.4h9V17h-9v-1.6zm0 3.4h6v1.6h-6v-1.6z"/></svg>';
    if (formUrl && status === 'open') {
      return `<a class="oc-btn oc-btn-form ${cls}" href="${esc(formUrl)}" target="_blank" rel="noopener noreferrer">${icon}<span>${T(UI.form)}</span><em aria-hidden="true">↗</em></a>`;
    }
    const label = status === 'closed' || status === 'results' ? UI.formClosed : UI.formSoon;
    return `<span class="oc-btn oc-btn-form is-disabled ${cls}" role="link" aria-disabled="true">${icon}<span>${T(label)}</span></span>`;
  }
  function discordIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1.1a15.6 15.6 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-2.9-11.7zM8.5 14.7c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2zm7 0c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2z"/></svg>';
  }
  function shareHref() {
    const u = new URL('https://twitter.com/intent/tweet');
    u.searchParams.set('text', t(C.share && C.share.text) || document.title);
    u.searchParams.set('url', C.shareUrl || location.href.split('?')[0]);
    if (C.share && C.share.hashtags && C.share.hashtags.length) u.searchParams.set('hashtags', C.share.hashtags.join(','));
    return u.toString();
  }
  function shareBtns() {
    return `<a class="oc-btn oc-btn-ghost" href="${esc(shareHref())}" target="_blank" rel="noopener noreferrer"><b aria-hidden="true">𝕏</b><span>${T(UI.share)}</span></a>` +
      `<button class="oc-btn oc-btn-ghost" type="button" data-oc-copy><span>${T(UI.copy)}</span></button>`;
  }
  const plannedTag = () => `<em class="oc-planned">${T(UI.planned)}</em>`;
  function value(v, tentative, planned) {
    const text = t(v);
    const mark = (tentative ? `<em class="oc-tbc">${T(UI.tbc)}</em>` : '') + (planned ? plannedTag() : '');
    return text == null ? `<span class="oc-tba">${UI.tba}</span>${mark}` : `${esc(text)}${mark}`;
  }
  // s = { en: 'ABOUT', ja: '企画概要' } (built-in) or { title: {ja, en} } (info sections)
  function head(s, no) {
    const en = s.en || (s.title && s.title.en) || '';
    const ja = s.ja || (s.title && s.title.ja) || en;
    return `<header class="oc-head"><p class="oc-eyebrow"><span>${no}</span> // ${esc(en.toUpperCase())}</p><h2>${esc(lang() === 'en' ? en : ja)}</h2></header>`;
  }
  const pad = (n) => String(n).padStart(2, '0');
  const reveal = (first) => (first ? 'reveal-on-scroll' : 'reveal-on-scroll is-visible');

  function heroVisual() {
    // A compilation disc: grooves, one arc per track slot, title text around the label.
    // Plain SVG; the disc turns very slowly (CSS transform, paused for reduced motion).
    const cx = 250, cy = 250, P = (r, a) => [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)];
    const arcs = Array.from({ length: 12 }, (_, i) => {
      const a0 = (i * 30 + 1.4 - 90) * Math.PI / 180, a1 = ((i + 1) * 30 - 1.4 - 90) * Math.PI / 180;
      const [x0, y0] = P(216, a0), [x1, y1] = P(216, a1), [x2, y2] = P(204, a1), [x3, y3] = P(204, a0);
      return `<path class="${i === 0 ? 'is-on' : ''}" d="M${x0} ${y0}A216 216 0 0 1 ${x1} ${y1}L${x2} ${y2}A204 204 0 0 0 ${x3} ${y3}Z"/>`;
    }).join('');
    const ring = `${C.hero.albumTitle || ''} · ${C.hero.team} · ${C.hero.kicker} · `;
    return `<svg class="oc-visual" viewBox="0 0 500 500" aria-hidden="true" focusable="false">
      <g class="oc-axis"><line x1="0" y1="250" x2="500" y2="250"/><line x1="250" y1="0" x2="250" y2="500"/></g>
      <g class="oc-disc">
        <circle class="oc-disc-edge" cx="250" cy="250" r="232"/>
        <g class="oc-arcs">${arcs}</g>
        <g class="oc-grooves">${[190, 176, 163, 151, 140, 130].map(r => `<circle cx="250" cy="250" r="${r}"/>`).join('')}</g>
        <path id="ocRingPath" class="oc-ring-path" d="M250 250m-100 0a100 100 0 1 1 200 0a100 100 0 1 1-200 0"/>
        <text class="oc-ring-text"><textPath href="#ocRingPath">${ring}</textPath></text>
        <circle class="oc-disc-label" cx="250" cy="250" r="78"/>
        <circle class="oc-disc-hole" cx="250" cy="250" r="13"/>
      </g>
      <text class="oc-disc-mark" x="250" y="228" text-anchor="middle">Ø</text>
      <text class="oc-disc-sub" x="250" y="292" text-anchor="middle">${esc(C.hero.albumTitle || 'COMPILATION')}</text>
    </svg>`;
  }

  /* ---------- sections ---------- */
  const DEFAULT_ORDER = ['about', 'requirements', 'schedule', 'submit', 'terms', 'faq'];
  const BUILDERS = {
    about: (R, no) => `<section class="oc-section oc-about ${R}" id="about">${head(UI.sections.about, no)}
  <div class="oc-about-body">${(C.about || []).map(p => `<p>${T(p)}</p>`).join('')}</div>
</section>`,

    requirements: (R, no) => `<section class="oc-section ${R}" id="requirements">${head(UI.sections.requirements, no)}
  <dl class="oc-req">${(C.requirements || []).map((r, i) => `
    <div class="oc-req-item"><dt><span>${pad(i + 1)}</span>${T(r.label)}</dt><dd>${value(r.value, r.tentative, r.planned)}</dd></div>`).join('')}
  </dl>
  <p class="oc-legend"><em class="oc-tbc">${T(UI.tbc)}</em>${lang() === 'en' ? 'Provisional — may change when submissions open.' : '仮の条件です。正式な募集開始時に変更される可能性があります。'}${plannedTag()}${lang() === 'en' ? 'Planned — not final yet.' : '予定（未確定）'}<span class="oc-tba">${UI.tba}</span>${lang() === 'en' ? 'To be announced.' : '未定・後日発表'}</p>
</section>`,

    schedule: (R, no) => `<section class="oc-section ${R}" id="schedule">${head(UI.sections.schedule, no)}
  <ol class="oc-timeline">${(C.schedule || []).map((s, i) => {
    const d = fmtDate(s.date);
    return `<li class="${s.key === 'deadline' ? 'is-key' : ''}"><span class="oc-tl-no">${pad(i + 1)}</span><span class="oc-tl-date">${d ? esc(d) : `<span class="oc-tba">${UI.tba}</span>`}${s.time ? `<small>${esc(s.time)}</small>` : ''}</span><span class="oc-tl-label">${T(s.label)}${s.planned ? plannedTag() : ''}</span></li>`;
  }).join('')}</ol>
  ${C.scheduleNote ? `<p class="oc-section-note">${T(C.scheduleNote)}</p>` : ''}
</section>`,

    submit: (R, no) => `<section class="oc-section ${R}" id="submit">${head(UI.sections.submit, no)}
  <div class="oc-submit">
    <ol class="oc-steps">${(C.steps || []).map((s, i) => `<li><span>STEP ${pad(i + 1)}</span><p>${T(s)}</p></li>`).join('')}</ol>
    <div class="oc-prep">
      <h3>${T(UI.submitInfo)}</h3>
      <ul>${(C.submitInfo || []).map(s => `<li><span>${T(s.label)}</span><em class="${s.optional ? 'is-opt' : 'is-req'}">${T(s.optional ? UI.optional : UI.required)}</em></li>`).join('')}</ul>
      <div class="oc-actions">${formBtn('oc-btn-primary')}${discordBtn()}</div>
    </div>
  </div>
</section>`,

    terms: (R, no) => {
      // terms: flat list, or groups { title, items }. Items may carry a sub-list: { ja, en, list: [...] }.
      const groups = (C.terms || []).length && C.terms[0].items ? C.terms : [{ items: C.terms || [] }];
      let n = 0;
      const meta = C.termsMeta ? `<p class="oc-terms-meta"><span>${T(UI.termsVersion)}: <b>${T(C.termsMeta.version)}</b></span><span>${T(UI.termsUpdated)}: <b>${esc(fmtDate(C.termsMeta.updated) || '')}</b></span></p>` : '';
      return `<section class="oc-section ${R}" id="terms">${head(UI.sections.terms, no)}
  ${meta}
  ${C.termsFinal ? '' : `<p class="oc-draft"><b>${T(UI.draftTag)}</b><span>${T(UI.draft)}</span></p>`}
  ${groups.map(g => `<div class="oc-terms-group">${g.title ? `<h3 class="oc-terms-title">${T(g.title)}</h3>` : ''}
    <ol class="oc-terms">${g.items.map(it => `<li><span>${pad(++n)}</span><div><p>${T(it)}</p>${it.list ? `<ul class="oc-sublist">${it.list.map(x => `<li>${T(x)}</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ol>
  </div>`).join('')}
</section>`;
    },

    faq: (R, no) => `<section class="oc-section ${R}" id="faq">${head(UI.sections.faq, no)}
  <div class="oc-faq">${(C.faq || []).map((f, i) => `
    <details data-faq="${i}"><summary><span class="oc-faq-q">Q${pad(i + 1)}</span><span>${T(f.q)}</span><i aria-hidden="true"></i></summary>
      <div class="oc-faq-a">${f.a == null
        ? `<p><span class="oc-tba">${UI.tba}</span>${f.note ? T(f.note) : T(UI.tbaNote)}</p>`
        : `<p>${T(f.a)}</p>`}</div>
    </details>`).join('')}
  </div>
</section>`
  };
  // Free-form info sections from the settings: C.info[key] = { title: {ja,en}, rows: [{label, value, planned, tentative}], notes: [...] }
  function infoSection(key, R, no) {
    const cfg = C.info[key];
    return `<section class="oc-section oc-info-section ${R}" id="${esc(key)}">${head(cfg, no)}
  ${cfg.rows ? `<dl class="oc-info">${cfg.rows.map(r => `<div><dt>${T(r.label)}</dt><dd>${value(r.value, r.tentative, r.planned)}</dd></div>`).join('')}</dl>` : ''}
  ${cfg.notes ? `<ul class="oc-notes">${cfg.notes.map(x => `<li>${T(x)}</li>`).join('')}</ul>` : ''}
</section>`;
  }
  function sectionsHtml(R) {
    const order = (C.sections || DEFAULT_ORDER).filter(k => BUILDERS[k] || (C.info && C.info[k]));
    return order.map((k, i) => (BUILDERS[k] ? BUILDERS[k](R, pad(i + 1)) : infoSection(k, R, pad(i + 1)))).join('\n\n');
  }

  /* ---------- page ---------- */
  function renderPage(root, first) {
    const R = reveal(first);
    const dl = deadline();
    const sNote = C.statusNotes && C.statusNotes[status];
    const resultsLink = status === 'results' && C.results && C.results.url
      ? `<a class="oc-btn oc-btn-primary" href="${esc(C.results.url)}" target="_blank" rel="noopener noreferrer"><span>${T(UI.resultsLink)}</span><em aria-hidden="true">↗</em></a>` : '';

    root.innerHTML = `
<section class="oc-hero is-${status}" aria-labelledby="ocTitle">
  <div class="oc-hero-bg" aria-hidden="true"><span class="oc-watermark">Ø</span></div>
  <div class="oc-hero-copy">
    <p class="oc-kicker"><span>${esc(C.hero.kicker)}</span>${preview ? `<em class="oc-preview">${UI.preview}</em>` : ''}</p>
    <h1 class="oc-title" id="ocTitle"><span class="oc-title-a">${esc(C.hero.title.split(' ')[0])}</span><span class="oc-title-b">${esc(C.hero.title.split(' ').slice(1).join(' '))}</span></h1>
    ${C.hero.host ? `<p class="oc-host">${T(C.hero.host)}</p>` : ''}
    <p class="oc-team">${esc(C.hero.team)}</p>
    ${C.hero.albumTitle ? `<p class="oc-album-title">${esc(C.hero.albumTitle)}</p>` : ''}
    <p class="oc-album">${esc(C.hero.album)}</p>
    <p class="oc-label">${T(C.hero.label)}</p>
    <dl class="oc-meta">
      <div><dt>${T(UI.status)}</dt><dd>${statusChip()}</dd></div>
      <div><dt>${T(UI.deadline)}</dt><dd class="oc-deadline">${dl ? esc(dl) : `<span class="oc-tba">${UI.tba}</span>`}</dd></div>
    </dl>
    ${sNote ? `<p class="oc-status-note">${T(sNote)}</p>` : ''}
    <div class="oc-actions">${resultsLink}${discordBtn('oc-btn-primary')}${formBtn()}<a class="oc-btn oc-btn-line" href="#requirements"><span>${T(UI.toReq)}</span><em aria-hidden="true">↓</em></a></div>
  </div>
  <div class="oc-hero-art">${heroVisual()}</div>
</section>

${status === 'coming-soon' ? `<div class="oc-notice" role="note"><b>COMING SOON</b><span>${T(C.statusNotes['coming-soon'])}</span></div>` : ''}

${sectionsHtml(R)}

<section class="oc-cta ${R}">
  <div><p class="oc-kicker"><span>${esc(C.hero.kicker)} // ${esc(C.hero.title)}</span></p><p class="oc-cta-host">${T(C.hero.host || '')}</p><p class="oc-cta-title">${esc(C.hero.albumTitle || C.hero.team)}</p><p class="oc-cta-sub">${esc(C.hero.team)} — ${esc(C.hero.album)}</p>${statusChip('is-small')}</div>
  <div class="oc-actions">${discordBtn('oc-btn-primary')}${formBtn()}${shareBtns()}<a class="oc-btn oc-btn-line" href="event.html"><span>${T(UI.backEvent)}</span></a></div>
</section>`;

    if (first) { root.classList.add('oc-enter'); setTimeout(() => root.classList.remove('oc-enter'), 2200); }

    // keep FAQ items that were open before a language switch
    openFaq.forEach(i => { const d = root.querySelector(`details[data-faq="${i}"]`); if (d) d.open = true; });
    root.querySelectorAll('details[data-faq]').forEach(d => {
      d.addEventListener('toggle', () => { const i = +d.dataset.faq; if (d.open) openFaq.add(i); else openFaq.delete(i); });
      smoothDetails(d);
    });
    root.querySelectorAll('[data-oc-copy]').forEach(btn => btn.addEventListener('click', async () => {
      const url = C.shareUrl || location.href.split('?')[0];
      try { await navigator.clipboard.writeText(url); } catch (_) {
        const ta = document.createElement('textarea'); ta.value = url; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (__) { /* ignore */ } ta.remove();
      }
      const label = btn.querySelector('span'); label.textContent = t(UI.copied);
      setTimeout(() => { label.textContent = t(UI.copy); }, 1600);
    }));
    root.querySelectorAll('a[href="#requirements"]').forEach(a => a.addEventListener('click', e => {
      const target = document.getElementById('requirements'); if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }));
    if (C.pageTitle) document.title = t(C.pageTitle);
  }

  /* Accordion: the answer fades / slides in with transform + opacity only.
     (v86 animated the height, which recalculated the page layout every frame = stutter.) */
  function smoothDetails(d) {
    const summary = d.querySelector('summary'), body = d.querySelector('.oc-faq-a');
    if (!summary || !body || !body.animate) return;
    let anim = null;
    summary.addEventListener('click', e => {
      if (reduceMotion()) return;
      e.preventDefault();
      if (anim) { anim.cancel(); anim = null; }
      if (!d.open) {
        d.open = true;
        anim = body.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }],
          { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
        anim.onfinish = () => { anim = null; };
      } else {
        anim = body.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }],
          { duration: 160, easing: 'ease-in' });
        anim.onfinish = () => { anim = null; d.open = false; };
      }
    });
  }

  /* ---------- status labels on other pages (EVENT card etc.) ---------- */
  function renderStatusLabels() {
    document.querySelectorAll('[data-opencall-status]').forEach(el => {
      if (el.dataset.opencallStatus && el.dataset.opencallStatus !== C.id) return;
      const s = STATUS[status];
      el.className = `event-status oc-event-status is-${status}`;
      el.textContent = lang() === 'en' ? s.code : `${s.code} / ${s.ja}`;
    });
  }

  const openFaq = new Set();
  const root = document.getElementById('opencall');
  if (root) renderPage(root, true);
  renderStatusLabels();
  window.addEventListener('pixilnoise:languagechange', () => {
    if (root) renderPage(root, false);
    renderStatusLabels();
  });
})();
