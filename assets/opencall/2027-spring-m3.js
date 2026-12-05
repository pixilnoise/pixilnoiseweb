/* =====================================================================
   OPEN CALL SETTINGS — 2027 SPRING M3 / ØVERCORE sound team
   ---------------------------------------------------------------------
   This one file holds everything the open-call page shows, in both languages.
   Edit the values here; you never need to touch the HTML.

   Text fields are { ja: '日本語', en: 'English' }. A plain string is used for both.
   null means "not decided yet" and is shown as TBA.
   tentative: true adds a "仮 / TBC" mark next to the value.
   Dates: 'YYYY-MM-DD' (shown as 2027.01.31), or text such as { ja:'1月下旬', en:'Late January' }.
   ===================================================================== */
window.PIXILNOISE_OPENCALL = {
  id: '2027-spring-m3',

  /* 'coming-soon' | 'open' | 'closed' | 'results'
     Preview another state without changing this: add ?preview=open to the page URL. */
  status: 'coming-soon',

  /* Discord invite URL, e.g. 'https://discord.gg/xxxxxxx'.
     Leave '' until it exists: every Discord button is shown as disabled. */
  discordInvite: 'https://discord.gg/v8c6NS2HtG',

  /* Entry form URL (Google Forms etc.). Leave '' until it exists.
     The form button only becomes active when status is 'open' AND this is set. */
  submitFormUrl: '',

  /* false = the terms are shown as a DRAFT with a "not final yet" notice. */
  termsFinal: false,

  /* Direct link used by the share buttons (keep in sync with the page file name). */
  shareUrl: 'https://pixilnoise.github.io/pixilnoiseweb/opencall-2027-spring-m3.html',
  share: {
    text: {
      ja: 'pixilnoise主催 ØVERCORE sound team 1st Compilation Album「XERØ//POINT」｜2027年春M3 楽曲公募',
      en: 'XERØ//POINT — ØVERCORE sound team 1st Compilation Album, hosted by pixilnoise | 2027 SPRING M3 MUSIC OPEN CALL'
    },
    hashtags: ['ØVERCORE', 'M3']
  },

  /* Browser tab title (the static <title>/OGP in the HTML is for sharing previews). */
  pageTitle: {
    ja: 'XERØ//POINT 楽曲公募｜2027 SPRING M3 OPEN CALL // pixilnoise',
    en: 'XERØ//POINT — 2027 SPRING M3 OPEN CALL // pixilnoise'
  },

  hero: {
    kicker: '2027 SPRING M3',
    title: 'OPEN CALL',
    host: { ja: 'pixilnoise主催', en: 'HOSTED BY PIXILNOISE' },
    team: 'ØVERCORE SOUND TEAM',
    albumTitle: 'XERØ//POINT',
    album: '1ST COMPILATION ALBUM',
    label: { ja: '楽曲公募 / MUSIC OPEN CALL', en: 'MUSIC OPEN CALL' }
  },

  /* Shown under the status in the hero and in the notice bar. */
  statusNotes: {
    'coming-soon': {
      ja: '募集準備中です。「仮」「TBA」の項目と提出規約は、募集開始時に正式な内容を発表します。',
      en: 'In preparation. Items marked TBC / TBA and the terms will be finalised when submissions open.'
    },
    open: { ja: '楽曲を募集中です。', en: 'Submissions are open.' },
    closed: { ja: '応募の受付は終了しました。ご応募ありがとうございました。', en: 'Submissions are closed. Thank you for your entries.' },
    results: { ja: '選考結果を発表しました。', en: 'The results have been announced.' }
  },

  /* Used when status is 'results' (optional). */
  results: {
    url: '',  // e.g. announcement post URL
    note: null
  },

  about: [
    {
      ja: 'pixilnoise主催 ØVERCORE sound teamでは、2027年春M3での頒布を目指したコンピレーションアルバム「XERØ//POINT」の制作を企画しています。',
      en: 'ØVERCORE sound team, hosted by pixilnoise, is planning the compilation album “XERØ//POINT”, aiming for release at M3 in spring 2027.'
    },
    {
      ja: '音楽ゲームを彩るような、個性と創造性にあふれた楽曲を募集予定です。ジャンルの指定はありません。',
      en: 'We plan to call for tracks full of character and creativity — the kind that would light up a rhythm game. There is no genre restriction.'
    },
    {
      ja: 'プロ・アマチュア、活動歴、国籍を問わず、さまざまなクリエイターの参加を歓迎します。',
      en: 'Professional or amateur, any background, any nationality — creators of all kinds are welcome.'
    }
  ],

  requirements: [
    { label: { ja: '主催', en: 'HOST' }, value: 'pixilnoise' },
    { label: { ja: '制作', en: 'PRODUCTION' }, value: 'ØVERCORE sound team' },
    { label: { ja: 'タイトル', en: 'TITLE' }, value: { ja: 'XERØ//POINT（1st Compilation Album）', en: 'XERØ//POINT (1st Compilation Album)' } },
    { label: { ja: '募集テーマ', en: 'THEME' }, value: { ja: '音ゲー向けの楽曲', en: 'Tracks for rhythm games' } },
    { label: { ja: '募集ジャンル', en: 'GENRES' }, value: { ja: '特に指定なし', en: 'No restriction' } },
    { label: { ja: 'BPM', en: 'BPM' }, value: { ja: '制限なし', en: 'No limit' } },
    { label: { ja: '楽曲尺', en: 'LENGTH' }, value: { ja: '2〜3分程度（柔軟に対応します）', en: 'Approx. 2–3 min (flexible)' } },
    { label: { ja: '応募楽曲', en: 'TRACK' }, value: { ja: '新曲のみ（既存曲は不可）／ボーカル入り可', en: 'New tracks only (no previously released tracks) / vocals OK' } },
    { label: { ja: '応募資格', en: 'ELIGIBILITY' }, value: { ja: 'プロ・アマ・国籍不問', en: 'Pro or amateur, any nationality' } },
    { label: { ja: '応募可能曲数', en: 'ENTRIES' }, value: { ja: '1人1曲（合作は別名義として扱います）', en: '1 track per person (a collaboration counts as a separate artist name)' } },
    { label: { ja: '採用予定数', en: 'SELECTIONS' }, value: { ja: '未定', en: 'TBD' } },
    { label: { ja: '応募費用', en: 'ENTRY FEE' }, value: { ja: '無料', en: 'Free' } },
    { label: { ja: '採用報酬', en: 'REWARD' }, value: null },
    { label: { ja: '楽曲形式', en: 'FORMAT' }, value: { ja: 'WAV、44.1kHz以上、24bit推奨', en: 'WAV, 44.1 kHz or higher, 24-bit recommended' }, tentative: true },
    { label: { ja: '応募方法', en: 'HOW TO ENTER' }, value: { ja: '応募フォームから提出（フォームは準備中）', en: 'Via the entry form (in preparation)' } },
    { label: { ja: '最新情報・質問', en: 'NEWS & QUESTIONS' }, value: { ja: 'Discordサーバー', en: 'Discord server' } },
    { label: { ja: 'リリース', en: 'RELEASE' }, value: { ja: '2027年春M3にてCD頒布予定', en: 'CD release planned at M3, spring 2027' } }
  ],


  /* key 'deadline' is also shown in the hero. date: null = TBA. */
  schedule: [
    { key: 'open', label: { ja: '公募開始', en: 'SUBMISSIONS OPEN' }, date: null },
    { key: 'deadline', label: { ja: '応募締切', en: 'DEADLINE' }, date: null },
    { key: 'review', label: { ja: '選考・結果通知', en: 'REVIEW & NOTIFICATION' }, date: null },
    { key: 'final', label: { ja: '採用楽曲の最終提出', en: 'FINAL MASTER DUE' }, date: null },
    { key: 'reveal', label: { ja: 'アルバム情報公開', en: 'ALBUM REVEAL' }, date: null },
    { key: 'release', label: { ja: '2027年春M3・リリース予定', en: 'RELEASE AT M3 SPRING 2027 (PLANNED)' }, date: null }
  ],

  steps: [
    { ja: '募集要項および提出規約を確認', en: 'Read the requirements and the terms' },
    { ja: 'Discordサーバーに参加し、公募専用カテゴリーを確認', en: 'Join the Discord server and check the open-call category' },
    { ja: '新曲を制作', en: 'Make a new track' },
    { ja: '応募フォームから楽曲を提出', en: 'Submit it through the entry form' },
    { ja: '選考結果を待つ', en: 'Wait for the results' }
  ],


  submitInfo: [
    { label: { ja: 'アーティスト名義', en: 'Artist name' } },
    { label: { ja: '楽曲タイトル', en: 'Track title' } },
    { label: { ja: 'BPM', en: 'BPM' } },
    { label: { ja: 'ジャンル', en: 'Genre' } },
    { label: { ja: '楽曲ファイル', en: 'Audio file' } },
    { label: { ja: 'SNS・活動サイトのURL', en: 'Social / website URL' }, optional: true },
    { label: { ja: '楽曲に関するコメント', en: 'Comment about the track' }, optional: true }
  ],

  terms: [
    { ja: '応募楽曲は応募者自身が制作した、未発表のオリジナル作品（新曲）であること。', en: 'Entries must be new, unreleased original works created by the entrant.' },
    { ja: '第三者の著作権、その他の権利を侵害していないこと。', en: 'Entries must not infringe the copyright or any other rights of third parties.' },
    { ja: '使用するサンプルや音声素材について必要な利用権を有していること。', en: 'You must hold the necessary rights for any samples or voice material used.' },
    { ja: '生成AIによって生成された音楽や音楽素材の使用は禁止とする。', en: 'Music or musical material produced by generative AI may not be used.' },
    { ja: '楽曲の著作権は原則として制作者本人に帰属する。', en: 'Copyright of each track remains, in principle, with its creator.' },
    { ja: '採用された楽曲について、アルバムの制作・頒布・販売・宣伝に必要な非独占的利用許諾を得る。', en: 'For selected tracks, we obtain a non-exclusive licence as needed to produce, distribute, sell and promote the album.' },
    { ja: '採用楽曲に対して、音量調整やマスタリングを行う場合がある。', en: 'Selected tracks may receive level adjustment or mastering.' },
    { ja: '採用楽曲は、CD発売日の1週間後から制作者自身で公開できる。', en: 'Creators may publish their selected track themselves from one week after the CD release date.' },
    { ja: '採用報酬および売上の扱いについては正式な募集開始前に確定する。', en: 'Rewards and handling of sales will be fixed before submissions officially open.' },
    { ja: 'M3への出展が実現しなかった場合、リリース方法が変更となる可能性がある。', en: 'If we are unable to exhibit at M3, the release method may change.' },
    { ja: '応募者の情報は公募の運営およびアルバム制作に必要な範囲で取り扱う。', en: 'Entrant information is handled only as far as needed to run the open call and produce the album.' }
  ],

  /* a: null = TBA (shown with "決まり次第お知らせします"). Do not fill in undecided conditions. */
  faq: [
    {
      q: { ja: '初心者でも応募できますか？', en: 'Can beginners enter?' },
      a: { ja: '応募はどなたでも可能です。ただし、採用にあたっては一定のクオリティを運営側で判断します。', en: 'Anyone can enter. Selection, however, is based on a level of quality judged by the organizers.' }
    },
    {
      q: { ja: '海外からでも応募できますか？', en: 'Can I enter from outside Japan?' },
      a: { ja: 'はい。国籍は問いません。', en: 'Yes. Any nationality is welcome.' }
    },
    {
      q: { ja: 'BPMやジャンルに制限はありますか？', en: 'Are there BPM or genre limits?' },
      a: { ja: 'BPM・ジャンルともに指定はありません。音ゲー向けの楽曲を募集しています。', en: 'No BPM or genre restriction. We are looking for tracks suited to rhythm games.' }
    },
    {
      q: { ja: '複数曲応募できますか？', en: 'Can I submit more than one track?' },
      a: { ja: '応募は1人1曲までです。合作曲は別名義として扱います。', en: 'One track per person. A collaboration is treated as a separate artist name.' }
    },
    {
      q: { ja: '既存曲でも応募できますか？', en: 'Can I submit an already released track?' },
      a: { ja: 'いいえ。既存曲は応募できません。新曲でご応募ください。', en: 'No. Previously released tracks are not accepted; please submit a new track.' }
    },
    {
      q: { ja: '合作曲でも応募できますか？', en: 'Can I submit a collaboration?' },
      a: { ja: 'はい。合作曲は別名義での応募として扱います。', en: 'Yes. A collaboration is treated as an entry under a separate artist name.' }
    },
    {
      q: { ja: 'ボーカル入り楽曲でも応募できますか？', en: 'Can I submit a track with vocals?' },
      a: { ja: 'はい。ボーカル入りの楽曲も応募できます。', en: 'Yes, tracks with vocals are welcome.' }
    },
    {
      q: { ja: '採用後も自分の楽曲を公開できますか？', en: 'Can I still publish my track after it is selected?' },
      a: { ja: 'はい。CD発売日の1週間後から公開できます。', en: 'Yes, from one week after the CD release date.' }
    },
    {
      q: { ja: '採用報酬はありますか？', en: 'Is there a reward for selected tracks?' },
      a: null,
      note: { ja: '採用報酬は正式な募集開始前に確定します。', en: 'Rewards will be fixed before submissions officially open.' }
    },
    {
      q: { ja: 'M3当日に現地へ行く必要はありますか？', en: 'Do I need to attend M3 in person?' },
      a: { ja: 'いいえ。来場の必要はありません。', en: 'No, you do not need to attend.' }
    },
    {
      q: { ja: '楽曲の提出先はどこですか？', en: 'Where do I submit my track?' },
      a: { ja: '応募フォームから提出していただきます。フォームは準備中で、URLは準備ができ次第このページでお知らせします。', en: 'Through the entry form. The form is in preparation; its URL will be posted on this page once ready.' }
    }
  ]
};
