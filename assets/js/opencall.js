/* opencall.js (v93) — renders an open-call page from window.PIXILNOISE_OPENCALL
   (settings file: assets/opencall/<id>.js). Reusable for future open calls.

   - Page: <main id="opencall"> is filled in.
   - Other pages (e.g. EVENT): [data-opencall-status] gets the current status label.
   - Follows the site's JA / EN switch (pixilnoise:languagechange) and re-renders.
   - ?preview=open|closed|results|coming-soon shows another status (PREVIEW mark).
   - submitVia: 'discord' -> entries go through the Discord server: the buttons become
     "Join Discord to submit" + "How to submit" (scrolls to #submit) and no form link is shown. */
(() => {
  'use strict';
  const C = window.PIXILNOISE_OPENCALL;
  if (!C) return;

  const STATUS = {
    'coming-soon': { code: 'COMING SOON', ja: '募集準備中', en: 'IN PREPARATION' },
    open: { code: 'NOW OPEN', ja: '募集受付中', en: 'ACCEPTING ENTRIES' },
    closed: { code: 'CLOSED', ja: '受付終了', en: 'SUBMISSIONS CLOSED' },
    results: { code: 'RESULTS', ja: '結果通知済み', en: 'RESULTS SENT' }
  };
  const UI = {
    status: { ja: '募集ステータス', en: 'STATUS' },
    start: { ja: '募集開始', en: 'OPENS' },
    deadline: { ja: '応募締切', en: 'DEADLINE' },
    discord: { ja: 'Discordに参加', en: 'JOIN DISCORD' },
    discordSubmit: { ja: 'Discordに参加して応募', en: 'JOIN DISCORD TO SUBMIT' },
    discordOff: { ja: 'Discord 準備中', en: 'DISCORD COMING SOON' },
    howTo: { ja: '応募方法を見る', en: 'HOW TO SUBMIT' },
    form: { ja: '楽曲を応募する', en: 'SUBMIT YOUR TRACK' },
    formSoon: { ja: '応募フォーム準備中', en: 'ENTRY FORM COMING SOON' },
    formClosed: { ja: '応募受付は終了しました', en: 'ENTRIES CLOSED' },
    toReq: { ja: '募集要項を見る', en: 'View requirements' },
    share: { ja: 'Xでシェア', en: 'Share on X' },
    copy: { ja: 'URLをコピー', en: 'Copy link' },
    copied: { ja: 'コピーしました', en: 'Copied' },
    tbc: { ja: '仮', en: 'TBC' },
    planned: { ja: '予定', en: 'PLANNED' },
    tba: 'TBA',
    tbaNote: { ja: '決まり次第、このページでお知らせします。', en: 'Will be announced on this page once decided.' },
    optional: { ja: '任意', en: 'OPTIONAL' },
    conditional: { ja: '該当者のみ', en: 'IF APPLICABLE' },
    submitInfo: { ja: '提出時に必要な情報', en: 'What you will need' },
    specs: { ja: '音源の提出仕様', en: 'Audio specifications' },
    draft: { ja: '草案です。今後、内容が変更・追加される場合があります。', en: 'Draft. These terms may still change or be added to.' },
    keyTerms: { ja: '応募前に必ず確認してほしい条件', en: 'Read these before you enter' },
    allTerms: { ja: '規約の全文（項目ごとに開閉できます）', en: 'Full terms (open each section)' },
    items: { ja: '項目', en: 'items' },
    termsVersion: { ja: '規約バージョン', en: 'Version' },
    termsUpdated: { ja: '最終更新', en: 'Last updated' },
    preview: 'PREVIEW',
    resultsLink: { ja: '結果を見る', en: 'View results' },
    backEvent: { ja: 'EVENTに戻る', en: 'Back to EVENT' },
    sections: {
      about: { en: 'ABOUT', ja: '企画概要' },
      requirements: { en: 'REQUIREMENTS', ja: '募集要項' },
      schedule: { en: 'SCHEDULE', ja: 'スケジュール' },
      submit: { en: 'HOW TO SUBMIT', ja: '応募方法' },
      release: { en: 'RELEASE & BENEFITS', ja: '頒布・採用特典' },
      terms: { en: 'TERMS & COPYRIGHT', ja: '提出規約・著作権' },
      faq: { en: 'FAQ', ja: 'よくある質問' }
    }
  };

  const lang = () => (document.documentElement.dataset.lang === 'en' ? 'en' : 'ja');
  const t = (v) => (v == null ? null : typeof v === 'object' ? (v[lang()] ?? v.ja ?? v.en) : String(v));
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (v) => esc(t(v));
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const preview = (() => {
    const p = new URLSearchParams(location.search).get('preview');
    return p && STATUS[p] ? p : null;
  })();
  const status = preview || (STATUS[C.status] ? C.status : 'coming-soon');
  const invite = /^https:\/\/(discord\.gg|discord\.com\/invite)\/\S+$/i.test(C.discordInvite || '') ? C.discordInvite : '';
  const viaDiscord = C.submitVia === 'discord';
  // with submitVia 'discord' the form lives only inside the Discord server: never link it here
  const formUrl = !viaDiscord && /^https:\/\/\S+$/i.test(C.submitFormUrl || '') ? C.submitFormUrl : '';
  const accepting = status === 'open';

  function fmtDate(d) {
    if (d == null || d === '') return null;
    if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d.replace(/-/g, '.');
    return t(d);
  }
  const scheduleItem = (key) => (C.schedule || []).find(s => s.key === key);

  /* ---------- small pieces ---------- */
  const tag = (cls, text) => `<em class="oc-tag ${cls}">${esc(text)}</em>`;
  const plannedTag = () => tag('is-planned', t(UI.planned));
  const tbcTag = () => tag('is-tbc', t(UI.tbc));
  function value(v, tentative, planned) {
    const text = t(v);
    const marks = (tentative ? tbcTag() : '') + (planned ? plannedTag() : '');
    return text == null ? `<span class="oc-tba">${UI.tba}</span>${marks}` : `${esc(text)}${marks}`;
  }
  function statusChip(extra = '') {
    const s = STATUS[status];
    return `<span class="oc-status is-${status} ${extra}"><i aria-hidden="true"></i><b>${s.code}</b><small>${esc(s[lang()])}</small></span>`;
  }
  function discordIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1.1a15.6 15.6 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-2.9-11.7zM8.5 14.7c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2zm7 0c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2z"/></svg>';
  }
  function discordBtn(cls = '') {
    const label = viaDiscord && accepting ? UI.discordSubmit : UI.discord;
    if (invite) return `<a class="oc-btn oc-btn-discord ${cls}" href="${esc(invite)}" target="_blank" rel="noopener noreferrer">${discordIcon()}<span>${T(label)}</span><em aria-hidden="true">↗</em></a>`;
    return `<span class="oc-btn oc-btn-discord is-disabled ${cls}" role="link" aria-disabled="true">${discordIcon()}<span>${T(UI.discordOff)}</span></span>`;
  }
  function formBtn(cls = '') {
    if (viaDiscord && accepting) return `<a class="oc-btn oc-btn-howto ${cls}" href="#submit"><span>${T(UI.howTo)}</span><em aria-hidden="true">↓</em></a>`;
    const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l5 5h-3.2v6h-3.6V8H7l5-5zM5 16h2v3h10v-3h2v5H5v-5z"/></svg>';
    if (formUrl && status === 'open') return `<a class="oc-btn oc-btn-form ${cls}" href="${esc(formUrl)}" target="_blank" rel="noopener noreferrer">${icon}<span>${T(UI.form)}</span><em aria-hidden="true">↗</em></a>`;
    const label = status === 'closed' || status === 'results' ? UI.formClosed : UI.formSoon;
    return `<span class="oc-btn oc-btn-form is-disabled ${cls}" role="link" aria-disabled="true">${icon}<span>${T(label)}</span></span>`;
  }
  function shareHref() {
    const u = new URL('https://twitter.com/intent/tweet');
    u.searchParams.set('text', t(C.share && C.share.text) || document.title);
    u.searchParams.set('url', C.shareUrl || location.href.split('?')[0]);
    if (C.share && C.share.hashtags && C.share.hashtags.length) u.searchParams.set('hashtags', C.share.hashtags.join(','));
    return u.toString();
  }
  // the note under the buttons (e.g. "Joining Discord is required…"), only while entries are accepted
  const submitNote = () => (C.submitNote && accepting ? `<p class="oc-submit-note">${T(C.submitNote)}</p>` : '');
  const shareLinks = () => `<a class="oc-textlink" href="${esc(shareHref())}" target="_blank" rel="noopener noreferrer">𝕏 ${T(UI.share)}</a><button class="oc-textlink" type="button" data-oc-copy>${T(UI.copy)}</button>`;
  function head(key, no) {
    const s = UI.sections[key] || {};
    const title = key === 'release' && C.release && C.release.title ? C.release.title : s;
    const en = title.en || '';
    return `<header class="oc-head"><p class="oc-eyebrow"><span>${no}</span>${esc(en.toUpperCase())}</p><h2>${esc(lang() === 'en' ? en : (title.ja || en))}</h2></header>`;
  }
  const rows = (list) => `<dl class="oc-rows">${list.map(r => `<div><dt>${T(r.label)}</dt><dd>${value(r.value, r.tentative, r.planned)}</dd></div>`).join('')}</dl>`;
  const notes = (list) => (list && list.length ? `<ul class="oc-notes">${list.map(x => `<li>${T(x)}</li>`).join('')}</ul>` : '');

  function heroJacket() {
    const J = C.hero.jacket;
    return `<figure class="oc-jacket">
      <div class="oc-jacket-float"><div class="oc-jacket-tilt">
        <img src="${esc(J.src)}" width="${J.width || 960}" height="${J.height || 960}" alt="${T(J.alt || C.hero.albumTitle)}" decoding="async" fetchpriority="high">
      </div></div>
      <span class="oc-jacket-shadow" aria-hidden="true"></span>
    </figure>`;
  }
  function heroVisual() {
    // A compilation disc (static SVG: a rotating SVG would repaint every frame).
    const cx = 250, cy = 250, P = (r, a) => [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)];
    const arcs = Array.from({ length: 12 }, (_, i) => {
      const a0 = (i * 30 + 1.4 - 90) * Math.PI / 180, a1 = ((i + 1) * 30 - 1.4 - 90) * Math.PI / 180;
      const [x0, y0] = P(216, a0), [x1, y1] = P(216, a1), [x2, y2] = P(204, a1), [x3, y3] = P(204, a0);
      return `<path class="${i === 0 ? 'is-on' : ''}" d="M${x0} ${y0}A216 216 0 0 1 ${x1} ${y1}L${x2} ${y2}A204 204 0 0 0 ${x3} ${y3}Z"/>`;
    }).join('');
    const ring = `${C.hero.albumTitle} · ${C.hero.team.toUpperCase()} · ${C.hero.kicker} · `;
    return `<svg class="oc-visual" viewBox="0 0 500 500" aria-hidden="true" focusable="false">
      <g class="oc-axis"><line x1="0" y1="250" x2="500" y2="250"/><line x1="250" y1="0" x2="250" y2="500"/></g>
      <g class="oc-disc">
        <circle class="oc-disc-edge" cx="250" cy="250" r="232"/>
        <g class="oc-arcs">${arcs}</g>
        <g class="oc-grooves">${[190, 176, 163, 151, 140, 130].map(r => `<circle cx="250" cy="250" r="${r}"/>`).join('')}</g>
        <path id="ocRingPath" class="oc-ring-path" d="M250 250m-100 0a100 100 0 1 1 200 0a100 100 0 1 1-200 0"/>
        <text class="oc-ring-text"><textPath href="#ocRingPath">${esc(ring)}</textPath></text>
        <circle class="oc-disc-label" cx="250" cy="250" r="78"/>
        <circle class="oc-disc-hole" cx="250" cy="250" r="13"/>
      </g>
      <text class="oc-disc-mark" x="250" y="228" text-anchor="middle">Ø</text>
      <text class="oc-disc-sub" x="250" y="292" text-anchor="middle">${esc(C.hero.albumTitle)}</text>
    </svg>`;
  }

  /* ---------- sections ---------- */
  const B = {
    about: (R, no) => `<section class="oc-section oc-about ${R}" id="about">${head('about', no)}
  ${C.concept ? `<div class="oc-concept">
    <p class="oc-concept-label">${esc(C.concept.label || 'CONCEPT')}</p>
    <p class="oc-statement">${T(C.concept.statement)}</p>
    <div class="oc-prose oc-concept-body">${(C.concept.body || []).map(p => `<p>${T(p)}</p>`).join('')}</div>
  </div>` : ''}
  <div class="oc-prose oc-about-notes">${(C.about || []).map(p => `<p>${T(p)}</p>`).join('')}</div>
</section>`,

    requirements: (R, no) => `<section class="oc-section ${R}" id="requirements">${head('requirements', no)}
  <ul class="oc-keys">${(C.requirementHighlights || []).map(h => `<li><span>${T(h.label)}</span><b>${T(h.value)}</b>${h.sub ? `<small>${T(h.sub)}</small>` : ''}</li>`).join('')}</ul>
  ${rows(C.requirements || [])}
</section>`,

    schedule: (R, no) => `<section class="oc-section ${R}" id="schedule">${head('schedule', no)}
  <ol class="oc-timeline">${(C.schedule || []).map((s, i) => {
    const d = fmtDate(s.date);
    return `<li class="${s.key === 'deadline' ? 'is-key' : ''}"><span class="oc-tl-no">${pad(i + 1)}</span><span class="oc-tl-date">${d ? esc(d) : `<span class="oc-tba">${UI.tba}</span>`}${s.time ? `<small>${esc(s.time)}</small>` : ''}</span><span class="oc-tl-label">${T(s.label)}${s.planned ? plannedTag() : ''}</span></li>`;
  }).join('')}</ol>
  ${C.scheduleNote ? `<p class="oc-small">${T(C.scheduleNote)}</p>` : ''}
</section>`,

    submit: (R, no) => `<section class="oc-section ${R}" id="submit">${head('submit', no)}
  <div class="oc-two">
    <ol class="oc-steps">${(C.steps || []).map((s, i) => `<li><span>${pad(i + 1)}</span><p>${T(s)}</p></li>`).join('')}</ol>
    <div class="oc-prep">
      <h3>${T(UI.submitInfo)}</h3>
      <ul>${(C.submitInfo || []).map(s => `<li>${T(s.label)}${s.optional ? tag('is-soft', t(UI.optional)) : s.conditional ? tag('is-soft', t(UI.conditional)) : ''}</li>`).join('')}</ul>
    </div>
  </div>
  <h3 class="oc-sub-h">${T(UI.specs)}</h3>
  <div class="oc-specs">${(C.submitSpecs || []).map(sp => `<div><h4>${T(sp.title)}</h4><ul>${sp.items.map(x => `<li>${T(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  ${C.submitSpecsNote ? `<p class="oc-small">${T(C.submitSpecsNote)}</p>` : ''}
  ${C.consent ? `<h3 class="oc-sub-h">${T(C.consent.title)}${C.consent.planned ? plannedTag() : ''}</h3><ul class="oc-consent">${C.consent.items.map(x => `<li>${T(x)}</li>`).join('')}</ul>` : ''}
  <div class="oc-actions">${viaDiscord ? discordBtn('oc-btn-primary') : formBtn('oc-btn-primary') + discordBtn()}</div>
  ${submitNote()}
</section>`,

    release: (R, no) => {
      const r = C.release || { blocks: [] };
      return `<section class="oc-section ${R}" id="release">${head('release', no)}
  <div class="oc-two oc-two-even">${r.blocks.map(b => `<div class="oc-block"><h3>${T(b.title)}</h3>${rows(b.rows || [])}${notes(b.notes)}</div>`).join('')}</div>
</section>`;
    },

    terms: (R, no) => {
      let n = 0;
      const meta = C.termsMeta ? `<p class="oc-meta-line"><span>${T(UI.termsVersion)} <b>${T(C.termsMeta.version)}</b></span><span>${T(UI.termsUpdated)} <b>${esc(fmtDate(C.termsMeta.updated) || '')}</b></span>${C.termsFinal ? '' : `<span class="oc-draft">${T(UI.draft)}</span>`}</p>` : '';
      const item = (it) => `<li><span class="oc-no">${pad(++n)}</span><div><p>${T(it)}</p>${it.list ? `<div class="oc-list ${it.listKind ? 'is-' + it.listKind : ''}">${it.listTitle ? `<b>${T(it.listTitle)}</b>` : ''}<ul>${it.list.map(x => `<li>${T(x)}</li>`).join('')}</ul></div>` : ''}</div></li>`;
      return `<section class="oc-section ${R}" id="terms">${head('terms', no)}
  ${meta}
  ${C.keyTerms ? `<div class="oc-keyterms"><h3>${T(UI.keyTerms)}</h3><ul>${C.keyTerms.map(x => `<li>${T(x)}</li>`).join('')}</ul></div>` : ''}
  <h3 class="oc-sub-h">${T(UI.allTerms)}</h3>
  <div class="oc-acc">${(C.terms || []).map((g, gi) => `
    <details data-acc="t${gi}"><summary><span class="oc-acc-title">${T(g.title)}</span><small>${g.items.length} ${T(UI.items)}</small><i aria-hidden="true"></i></summary>
      <div class="oc-acc-body"><ol class="oc-terms">${g.items.map(item).join('')}</ol></div>
    </details>`).join('')}
  </div>
</section>`;
    },

    faq: (R, no) => {
      let n = 0;
      const groups = (C.faq || []).length && C.faq[0].items ? C.faq : [{ items: C.faq || [] }];
      return `<section class="oc-section ${R}" id="faq">${head('faq', no)}
  ${groups.map((g, gi) => `<div class="oc-faq-group">${g.title ? `<h3 class="oc-sub-h">${T(g.title)}</h3>` : ''}
    <div class="oc-acc">${g.items.map((f, i) => `
      <details data-acc="f${gi}-${i}"><summary><span class="oc-q">Q${pad(++n)}</span><span class="oc-acc-title">${T(f.q)}</span><i aria-hidden="true"></i></summary>
        <div class="oc-acc-body"><p>${f.a == null ? `<span class="oc-tba">${UI.tba}</span>${T(f.note || UI.tbaNote)}` : T(f.a)}</p></div>
      </details>`).join('')}</div>
  </div>`).join('')}
</section>`;
    }
  };

  function sectionsHtml(R) {
    const order = (C.sections || Object.keys(B)).filter(k => B[k]);
    return order.map((k, i) => B[k](R, pad(i + 1))).join('\n');
  }

  /* ---------- page ---------- */
  function renderPage(root, first) {
    const R = first ? 'reveal-on-scroll' : 'reveal-on-scroll is-visible';
    const st = scheduleItem(C.hero.startKey || 'open'), dl = scheduleItem(C.hero.deadlineKey || 'deadline');
    const dateCell = (s) => {
      const d = s && fmtDate(s.date);
      return d ? `${esc(d)}${s.time ? ` <small>${esc(s.time)}</small>` : ''}${s.planned ? plannedTag() : ''}` : `<span class="oc-tba">${UI.tba}</span>`;
    };
    const sNote = C.statusNotes && C.statusNotes[status];
    const resultsLink = status === 'results' && C.results && C.results.url
      ? `<a class="oc-btn oc-btn-primary" href="${esc(C.results.url)}" target="_blank" rel="noopener noreferrer"><span>${T(UI.resultsLink)}</span><em aria-hidden="true">↗</em></a>` : '';

    root.innerHTML = `
<section class="oc-hero is-${status}" aria-labelledby="ocTitle">
  <div class="oc-hero-bg" aria-hidden="true"></div>
  <div class="oc-hero-copy">
    <p class="oc-kicker"><span>${esc(C.hero.kicker)}</span><span>${T(C.hero.callLabel)}</span>${preview ? `<em class="oc-preview">${UI.preview}</em>` : ''}</p>
    <h1 class="oc-title" id="ocTitle">${esc(C.hero.albumTitle)}</h1>
    <p class="oc-byline"><b>${esc(C.hero.team)}</b><span>${esc(C.hero.album)}</span></p>
    <p class="oc-host">${T(C.hero.host)}</p>
    <p class="oc-lead">${T(C.hero.lead)}</p>
    <dl class="oc-facts">
      <div><dt>${T(UI.status)}</dt><dd>${statusChip()}</dd></div>
      <div><dt>${T(UI.start)}</dt><dd>${dateCell(st)}</dd></div>
      <div class="is-deadline"><dt>${T(UI.deadline)}</dt><dd>${dateCell(dl)}</dd></div>
    </dl>
    <div class="oc-actions">${resultsLink}${discordBtn('oc-btn-primary')}${formBtn()}</div>
    ${submitNote()}
    ${sNote ? `<p class="oc-status-note">${T(sNote)}</p>` : ''}
    <a class="oc-textlink oc-down" href="#requirements">${T(UI.toReq)} ↓</a>
  </div>
  <div class="oc-hero-art${C.hero.jacket ? ' has-jacket' : ''}">${C.hero.jacket ? heroJacket() : heroVisual()}</div>
</section>
${sectionsHtml(R)}
<section class="oc-cta ${R}">
  <div>
    <p class="oc-kicker"><span>${esc(C.hero.kicker)}</span><span>${T(C.hero.callLabel)}</span></p>
    <p class="oc-cta-title">${esc(C.hero.albumTitle)}</p>
    <p class="oc-byline"><b>${esc(C.hero.team)}</b><span>${esc(C.hero.album)}</span></p>
    ${statusChip('is-small')}
  </div>
  <div class="oc-cta-side">
    <div class="oc-actions">${discordBtn('oc-btn-primary')}${formBtn()}</div>
    ${submitNote()}
    <p class="oc-links">${shareLinks()}<a class="oc-textlink" href="event.html">${T(UI.backEvent)}</a></p>
  </div>
</section>`;

    if (first) { root.classList.add('oc-enter'); setTimeout(() => root.classList.remove('oc-enter'), 2200); }
    // keep accordions that were open before a language switch
    root.querySelectorAll('details[data-acc]').forEach(d => {
      if (openAcc.has(d.dataset.acc)) d.open = true;
      d.addEventListener('toggle', () => { if (d.open) openAcc.add(d.dataset.acc); else openAcc.delete(d.dataset.acc); });
      smoothDetails(d);
    });
    root.querySelectorAll('[data-oc-copy]').forEach(btn => btn.addEventListener('click', async () => {
      const url = C.shareUrl || location.href.split('?')[0];
      try { await navigator.clipboard.writeText(url); } catch (_) {
        const ta = document.createElement('textarea'); ta.value = url; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (__) { /* ignore */ } ta.remove();
      }
      btn.textContent = t(UI.copied);
      setTimeout(() => { btn.textContent = t(UI.copy); }, 1600);
    }));
    root.querySelectorAll('a[href="#requirements"], a[href="#submit"]').forEach(a => a.addEventListener('click', e => {
      const target = document.getElementById(a.getAttribute('href').slice(1)); if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    }));
    if (C.pageTitle) document.title = t(C.pageTitle);
    // the floating artwork only animates while it is on screen
    const art = root.querySelector('.oc-jacket');
    if (art && 'IntersectionObserver' in window) {
      if (jacketIO) jacketIO.disconnect();
      jacketIO = new IntersectionObserver(es => es.forEach(e => art.classList.toggle('is-paused', !e.isIntersecting)));
      jacketIO.observe(art);
    }
  }
  let jacketIO = null;

  /* Accordion: the content fades / slides in with transform + opacity only
     (animating height would recalculate the page layout every frame). */
  function smoothDetails(d) {
    const summary = d.querySelector('summary'), body = d.querySelector('.oc-acc-body');
    if (!summary || !body || !body.animate) return;
    let anim = null;
    summary.addEventListener('click', e => {
      if (reduceMotion()) return;
      e.preventDefault();
      if (anim) { anim.cancel(); anim = null; }
      if (!d.open) {
        d.open = true;
        anim = body.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
        anim.onfinish = () => { anim = null; };
      } else {
        anim = body.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 160, easing: 'ease-in' });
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

  const openAcc = new Set();
  const root = document.getElementById('opencall');
  if (root) renderPage(root, true);
  renderStatusLabels();
  window.addEventListener('pixilnoise:languagechange', () => {
    if (root) renderPage(root, false);
    renderStatusLabels();
  });
})();
