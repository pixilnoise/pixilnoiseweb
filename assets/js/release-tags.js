/* v80 — automatic release badges and filter categories.
   Runs on HOME and RELEASE right after the cards are parsed, before the filter /
   sort / RANDOM SELECT scripts read them.

   What each card needs:
     <h3>title</h3>, <p>artist</p>, <span class="release-genre">GENRE / GENRE</span>
   Optional hints (free words, Japanese OK):
     data-tags="melodic 歌もの くせもの commission"

   Badges (top-right of the jacket)
     REMIX       title or hint contains "remix"
     ALBUM       title contains "ep" / "album" / "アルバム" as a word, e.g. 【from ○○ ep】, or hint "album"
     COLLAB      artist line contains " x ", " × " or " & "  (feat. / ft. is NOT collab), or hint "collab"
     COMMISSION  hint "commission" / "コミッション" / "依頼"  (cannot be guessed from the title)

   Filter categories
     hard          genre has hardcore / speedcore / artcore / j-core / rhythm game / dubstep / neurobass ...
     melodic       genre or hint "melodic" / "メロディック"
     vocal         genre or hint vocal / vocaloid / 歌もの, or artist has feat. / ft. / 初音ミク
     pop           genre or hint pop / kawaii / 一般
     experimental  genre or hint experimental / くせもの / ???
     remix album collab   follow the badges

   Manual override: a card that already has data-categories="..." keeps exactly
   those categories (badge types are still added). Hint words prefixed with "-"
   remove a result, e.g. data-tags="-melodic" or data-tags="-collab". */
(() => {
  'use strict';

  const ICONS = {
    collab: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c.6-3.1 2.3-5 5-5s4.4 1.9 5 5"/><path d="M11 19c.5-2.6 2.2-4.4 5-4.4 2.4 0 4 1.4 5 4.4"/></svg>',
    remix: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h8a4 4 0 0 1 4 4v1"/><path d="m13 9 3 3 3-3"/><path d="M20 17h-8a4 4 0 0 1-4-4v-1"/><path d="m11 15-3-3-3 3"/></svg>',
    album: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v3M20 12h-3M12 20v-3M4 12h3"/></svg>',
    commission: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="1.5"/><path d="M9 7V5.5h6V7"/><path d="M4 12h16"/><path d="M10 12v2h4v-2"/></svg>'
  };
  const BADGE_ORDER = ['collab', 'remix', 'album', 'commission'];

  const RULES = {
    badge: {
      remix: { title: /remix|リミックス/i, hint: /remix|リミックス/i },
      album: { title: /(^|[^a-z0-9])(ep|album)([^a-z0-9]|$)|アルバム/i, hint: /album|アルバム|(^|\s)ep(\s|$)/i },
      collab: { artist: /\s(x|×|&)\s/i, hint: /collab|コラボ/i },
      commission: { hint: /commission|コミッション|依頼|受注/i }
    },
    category: {
      hard: /hardcore|speedcore|artcore|gabber|frenchcore|breakcore|j-?core|rhythm\s*game|rythm\s*game|音ゲー|dubstep|drum\s*(and|&|n)\s*bass|neuro|hi-?tech|schranz|complextro|hardstyle|hard\s*renaissance/i,
      melodic: /melodic|メロディック|メロ/i,
      vocal: /vocal|vocaloid|ボカロ|歌もの|歌物/i,
      pop: /(^|[^a-z])pop([^a-z]|$)|j-?pop|kawaii|一般/i,
      experimental: /experimental|くせ|癖|\?\?\?/i
    },
    vocalArtist: /feat\.?|(^|\s)ft\.|初音ミク|miku/i
  };

  const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

  function analyse(card) {
    const title = text(card.querySelector('h3'));
    const info = card.querySelector('.release-library-info');
    const artist = text(info && info.querySelector(':scope > p'));
    const genre = text(card.querySelector('.release-genre'));
    const hintRaw = card.dataset.tags || '';
    const removed = new Set((hintRaw.match(/(^|\s)-[^\s]+/g) || []).map(s => s.trim().slice(1).toLowerCase()));
    const hint = hintRaw.replace(/(^|\s)-[^\s]+/g, ' ');

    const badges = BADGE_ORDER.filter(type => {
      const r = RULES.badge[type];
      return (r.title && r.title.test(title)) || (r.artist && r.artist.test(artist)) || (r.hint && r.hint.test(hint));
    });

    const auto = Object.keys(RULES.category).filter(cat => RULES.category[cat].test(genre) || RULES.category[cat].test(hint));
    if (!auto.includes('vocal') && RULES.vocalArtist.test(artist)) auto.push('vocal');

    const manual = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
    // A hand-set list wins; badge types (remix / album / collab) are always filterable.
    const cats = new Set(manual.length ? manual : auto);
    manual.filter(c => ICONS[c] && c !== 'commission').forEach(c => { if (!badges.includes(c)) badges.push(c); });
    badges.filter(b => b !== 'commission').forEach(b => cats.add(b));

    const finalBadges = BADGE_ORDER.filter(b => badges.includes(b) && !removed.has(b));
    removed.forEach(r => cats.delete(r));
    return { badges: finalBadges, categories: [...cats] };
  }

  function render(card, badges) {
    const art = card.querySelector('.release-library-art');
    if (!art) return;
    let box = art.querySelector('.release-type-badges');
    if (!badges.length) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement('div');
      box.className = 'release-type-badges';
      box.setAttribute('aria-label', 'Release type');
      const mark = art.querySelector('.release-open-mark');
      art.insertBefore(box, mark || null);
    }
    box.innerHTML = badges.map(b =>
      `<span class="release-type-badge is-${b}">${ICONS[b]}<span>${b.toUpperCase()}</span></span>`).join('');
  }

  document.querySelectorAll('.release-library-card:not(.release-placeholder)').forEach(card => {
    const r = analyse(card);
    card.dataset.categories = r.categories.join(' ');
    render(card, r.badges);
  });

  // Exposed for checking in the browser console: pixilnoiseReleaseTags(card)
  window.pixilnoiseReleaseTags = analyse;
})();

/* v83 — RELEASE: run the idle float / COMING SOON noise animations only for cards
   that are on (or near) the screen. Off-screen cards get .is-offscreen, which
   pauses their animations (see motion.css). */
(() => {
  'use strict';
  if (!document.body.classList.contains('release-page') || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e =>
    e.target.classList.toggle('is-offscreen', !e.isIntersecting)), { rootMargin: '200px 0px' });
  document.querySelectorAll('#releaseGrid .release-library-card').forEach(card => {
    card.classList.add('is-offscreen');
    io.observe(card);
  });
})();
