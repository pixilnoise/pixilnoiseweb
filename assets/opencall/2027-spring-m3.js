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
      ja: '募集準備中です。正式な募集は、応募フォームの完成と規約の最終確認が済みしだい開始します（開始予定：2026年12月14日）。「予定」「仮」「TBA」の項目は変更される場合があります。',
      en: 'In preparation. Submissions will officially open once the entry form is ready and the terms have had their final review (planned: 14 December 2026). Items marked PLANNED / TBC / TBA may change.'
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

  /* Order of the page sections. Built-in: about, requirements, schedule, submit, terms, faq.
     Any other key is taken from `info` below. Numbers (01, 02 …) follow this order. */
  sections: ['about', 'requirements', 'schedule', 'release', 'benefits', 'ai', 'submit', 'terms', 'faq'],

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

  /* tentative: true -> "仮 / TBC" mark. planned: true -> "予定 / PLANNED" mark. value null -> TBA. */
  requirements: [
    { label: { ja: '主催', en: 'HOST' }, value: 'pixilnoise' },
    { label: { ja: '制作', en: 'PRODUCTION' }, value: 'ØVERCORE sound team' },
    { label: { ja: 'タイトル', en: 'TITLE' }, value: { ja: 'XERØ//POINT（1st Compilation Album）', en: 'XERØ//POINT (1st Compilation Album)' } },
    { label: { ja: '募集テーマ', en: 'THEME' }, value: { ja: '音ゲー向けの楽曲', en: 'Tracks for rhythm games' } },
    { label: { ja: '募集ジャンル', en: 'GENRES' }, value: { ja: '特に指定なし', en: 'No restriction' } },
    { label: { ja: 'BPM', en: 'BPM' }, value: { ja: '制限なし', en: 'No limit' } },
    { label: { ja: '楽曲尺', en: 'LENGTH' }, value: { ja: '2〜3分程度（柔軟に対応します）', en: 'Approx. 2–3 min (flexible)' } },
    { label: { ja: '応募楽曲', en: 'TRACK' }, value: { ja: '未発表のオリジナル楽曲（書き下ろし・過去に制作した未公開曲のどちらも可）／ボーカル入り可', en: 'Unreleased original tracks (newly written or older unpublished work) / vocals OK' } },
    { label: { ja: '応募できない楽曲', en: 'NOT ACCEPTED' }, value: { ja: 'フル尺が公開済みの楽曲、販売・配信済みの楽曲、他の公募で審査中の楽曲', en: 'Tracks already published in full, sold or distributed, or currently under review in another open call' } },
    { label: { ja: '応募資格', en: 'ELIGIBILITY' }, value: { ja: 'プロ・アマ・国籍不問', en: 'Pro or amateur, any nationality' } },
    { label: { ja: '応募可能曲数', en: 'ENTRIES' }, value: { ja: '1人1曲（合作は別名義として扱います）', en: '1 track per person (a collaboration counts as a separate artist name)' } },
    { label: { ja: '採用曲数', en: 'SELECTIONS' }, value: { ja: '応募状況および審査結果に応じて決定', en: 'Decided by the number of entries and the review' } },
    { label: { ja: '応募費用', en: 'ENTRY FEE' }, value: { ja: '無料', en: 'Free' } },
    { label: { ja: '採用報酬', en: 'REWARD' }, value: { ja: '金銭報酬・売上分配なし（採用者限定価格でCDを購入可）', en: 'No payment or revenue share (selected artists can buy the CD at a special price)' } },
    { label: { ja: '生成AI', en: 'GENERATIVE AI' }, value: { ja: '楽曲・音楽素材への使用禁止', en: 'Not allowed in the music or musical material' } },
    { label: { ja: '楽曲形式', en: 'FORMAT' }, value: { ja: 'WAV、44.1kHz以上、24bit推奨', en: 'WAV, 44.1 kHz or higher, 24-bit recommended' }, tentative: true },
    { label: { ja: '応募方法', en: 'HOW TO ENTER' }, value: { ja: '応募フォームから提出（フォームは準備中）', en: 'Via the entry form (in preparation)' } },
    { label: { ja: '最新情報・質問', en: 'NEWS & QUESTIONS' }, value: { ja: 'Discordサーバー', en: 'Discord server' } },
    { label: { ja: 'リリース', en: 'RELEASE' }, value: { ja: '2027年春M3でCD先行頒布、翌日からオンライン販売・配信', en: 'CD first at M3 spring 2027, online sales and streaming from the next day' }, planned: true }
  ],

  /* key 'deadline' is also shown in the hero. date: 'YYYY-MM-DD' or null (TBA). time: optional. planned: true -> 予定 mark. */
  schedule: [
    { key: 'announce', label: { ja: '企画先行告知', en: 'PROJECT ANNOUNCEMENT' }, date: '2026-12-05' },
    { key: 'open', label: { ja: '正式公募開始', en: 'SUBMISSIONS OPEN' }, date: '2026-12-14', planned: true },
    { key: 'deadline', label: { ja: '応募締切', en: 'ENTRY DEADLINE' }, date: '2027-02-14', time: '23:59 JST' },
    { key: 'review', label: { ja: '選考結果通知', en: 'RESULTS NOTIFIED' }, date: '2027-02-21', planned: true },
    { key: 'final', label: { ja: '最終音源提出締切', en: 'FINAL MASTER DUE' }, date: '2027-03-01' },
    { key: 'reveal', label: { ja: 'アルバム情報・XFD公開', en: 'ALBUM INFO & XFD' }, date: '2027-04-10', planned: true },
    { key: 'm3', label: { ja: 'M3・CD先行頒布', en: 'M3 — CD FIRST RELEASE' }, date: '2027-04-25', planned: true },
    { key: 'online', label: { ja: 'オンライン販売・配信開始', en: 'ONLINE SALES & STREAMING' }, date: '2027-04-26', planned: true },
    { key: 'unlock', label: { ja: '採用楽曲の個人公開解禁', en: 'ARTISTS MAY PUBLISH THEIR TRACK' }, date: '2027-05-02', planned: true }
  ],
  scheduleNote: {
    ja: '「予定」の日程は変更になる場合があります。配信サービス側の審査等により、配信開始日が前後する可能性があります。',
    en: 'Dates marked PLANNED may change. The streaming start date may shift depending on review by the distribution services.'
  },

  /* Extra sections (keys listed in `sections` above). rows: label / value (+ planned, tentative); notes: bullet list. */
  info: {
    release: {
      title: { ja: '頒布・配信', en: 'RELEASE & DISTRIBUTION' },
      rows: [
        { label: { ja: 'M3（2027年春）', en: 'M3 (SPRING 2027)' }, value: { ja: 'CD先行頒布（2027年4月25日）', en: 'CD first release (25 April 2027)' }, planned: true },
        { label: { ja: 'オンライン', en: 'ONLINE' }, value: { ja: 'M3翌日（2027年4月26日）から販売・配信開始', en: 'Sales and streaming from the day after M3 (26 April 2027)' }, planned: true },
        { label: { ja: 'BOOTH', en: 'BOOTH' }, value: { ja: 'CD通販・デジタル販売', en: 'CD mail order and digital sales' } },
        { label: { ja: 'Bandcamp', en: 'BANDCAMP' }, value: { ja: 'デジタル販売', en: 'Digital sales' } },
        { label: { ja: 'ストリーミング', en: 'STREAMING' }, value: { ja: 'Spotify、Apple Music等で配信', en: 'Spotify, Apple Music and other services' } },
        { label: { ja: '採用楽曲の個人公開解禁', en: 'ARTISTS MAY PUBLISH' }, value: { ja: '初回正式リリース日の1週間後から（予定どおりM3で頒布した場合：2027年5月2日）', en: 'From one week after the first official release (if released at M3 as planned: 2 May 2027)' }, planned: true }
      ],
      notes: [
        { ja: '配信サービス側の審査等により、配信開始日が前後する可能性があります。', en: 'The streaming start date may shift depending on review by the distribution services.' },
        { ja: 'M3への出展が実現しなかった場合も、オンラインでのリリースを予定しています。その場合は、リリース日および個人公開解禁日を改めてご案内します。', en: 'If we cannot exhibit at M3, an online release is still planned. In that case the release date and the date artists may publish their tracks will be announced again.' }
      ]
    },
    benefits: {
      title: { ja: '採用特典・CD購入', en: 'BENEFITS & CD PURCHASE' },
      rows: [
        { label: { ja: '通常頒布価格', en: 'REGULAR PRICE' }, value: { ja: '1,500〜2,000円', en: '¥1,500–2,000' }, planned: true },
        { label: { ja: '採用者限定価格', en: 'PRICE FOR SELECTED ARTISTS' }, value: { ja: '1,000円', en: '¥1,000' } },
        { label: { ja: '金銭報酬・売上分配', en: 'PAYMENT / REVENUE SHARE' }, value: { ja: 'なし', en: 'None' } },
        { label: { ja: 'CDの購入', en: 'BUYING THE CD' }, value: { ja: '任意', en: 'Optional' } },
        { label: { ja: '受け取り', en: 'PICK-UP' }, value: { ja: 'M3会場での直接受取も可能', en: 'Can also be picked up in person at M3' } },
        { label: { ja: '国内配送', en: 'SHIPPING IN JAPAN' }, value: { ja: '送料は購入者負担', en: 'Shipping is paid by the buyer' } },
        { label: { ja: '海外からの購入', en: 'BUYING FROM ABROAD' }, value: { ja: 'BOOTHに対応する海外転送サービス等を利用できるようにする', en: 'To be possible through forwarding services that support BOOTH' }, planned: true },
        { label: { ja: '海外配送の費用', en: 'OVERSEAS COSTS' }, value: { ja: '送料・転送手数料・関税等は購入者負担', en: 'Shipping, forwarding fees, customs duties etc. are paid by the buyer' } },
        { label: { ja: '購入方法・送料', en: 'HOW TO BUY / SHIPPING FEES' }, value: { ja: 'リリース前にご案内します', en: 'Announced before the release' } }
      ],
      notes: [
        { ja: '採用者限定価格での購入方法、送料などの詳細は後日ご案内します。', en: 'How to buy at the special price, shipping fees and other details will be announced later.' }
      ]
    },
    ai: {
      title: { ja: '生成AIについて', en: 'GENERATIVE AI' },
      rows: [
        { label: { ja: '応募楽曲', en: 'ENTRIES' }, value: { ja: '楽曲および音楽素材への生成AIの使用は禁止', en: 'Generative AI may not be used in the music or any musical material' } },
        { label: { ja: '告知物', en: 'PROMOTION' }, value: { ja: '一部の告知画像やDiscordアイコンには生成AIを使用しています', en: 'Some announcement images and the Discord icon were made with generative AI' } },
        { label: { ja: 'アルバムジャケット', en: 'ALBUM ARTWORK' }, value: { ja: '最終ジャケットは人間のクリエイターが制作します', en: 'The final album artwork will be made by a human creator' } }
      ]
    }
  },

  steps: [
    { ja: '募集要項および提出規約を確認', en: 'Read the requirements and the terms' },
    { ja: 'Discordサーバーに参加し、公募専用カテゴリーを確認', en: 'Join the Discord server and check the open-call category' },
    { ja: '楽曲を用意（書き下ろし・未公開の既存作どちらも可）', en: 'Prepare your track (newly written or older unpublished work)' },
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

  /* Terms: version + date are shown above the list. Update both whenever the terms change. */
  termsMeta: {
    version: { ja: 'Ver.0.3（草案）', en: 'Ver. 0.3 (draft)' },
    updated: '2026-12-05'
  },
  terms: [
    {
      title: { ja: '応募楽曲', en: 'ENTRIES' },
      items: [
        { ja: '応募楽曲は、応募者自身が制作した未発表のオリジナル楽曲であること。今回の公募に向けた書き下ろし楽曲に限らず、過去に制作した未公開楽曲も、募集条件を満たしていれば応募できる。', en: 'Entries must be unreleased original tracks made by the entrant. Besides tracks written for this call, older unpublished tracks may also be entered if they meet the conditions.' },
        { ja: '既にフル尺が公開されている楽曲、および販売・配信済みの楽曲は応募できない。', en: 'Tracks already published in full, or already sold or distributed, cannot be entered.' },
        { ja: 'SNSやDiscordでの制作途中の音源（WIP）の部分的な公開は可能とする。フル尺の公開は禁止とする（運営への非公開提出を除く）。', en: 'Partial previews of work in progress (WIP) on social media or Discord are allowed. Publishing the full-length track is not (private submission to the organizers excepted).' },
        { ja: '他の公募で現在審査中の楽曲は応募できない。', en: 'Tracks currently under review in another open call cannot be entered.' },
        { ja: '第三者の著作権その他の権利を侵害していないこと。', en: 'Entries must not infringe the copyright or any other rights of third parties.' },
        { ja: '使用するサンプルや音声素材について、必要な利用権を有していること。', en: 'You must hold the necessary rights for any samples or voice material used.' },
        { ja: '楽曲および音楽素材への生成AIの使用は禁止とする。', en: 'Generative AI may not be used in the music or any musical material.' },
        { ja: '不採用となった楽曲について、運営は利用権を保持せず、制作者は自由に公開・利用できる。', en: 'For tracks that are not selected, the organizers keep no rights of use and the creator may publish and use them freely.' }
      ]
    },
    {
      title: { ja: '著作権・利用許諾', en: 'COPYRIGHT & LICENCE' },
      items: [
        { ja: '楽曲の著作権および原盤権は正当な権利者に帰属し、主催者への権利譲渡は行わない。', en: 'Copyright and master rights of each track remain with their rightful holders; no rights are transferred to the host.' },
        { ja: '採用楽曲について、主催者は以下の条件で非独占的な利用許諾を得る。利用許諾期間：期限なし／対象地域：全世界／利用目的：XERØ//POINTの制作、販売、頒布、配信および宣伝活動。', en: 'For selected tracks, the host obtains a non-exclusive licence on these terms. Term: no time limit / Territory: worldwide / Purpose: production, sale, distribution, streaming and promotion of XERØ//POINT.' },
        {
          ja: '具体的な利用範囲は以下のとおりとする。', en: 'The licence covers the following:',
          list: [
            { ja: 'CDの製造・複製・頒布・販売', en: 'Manufacturing, copying, distributing and selling the CD' },
            { ja: 'CDの増刷・再販', en: 'Reprinting and reselling the CD' },
            { ja: 'デジタルアルバムの販売・配信', en: 'Selling and distributing the digital album' },
            { ja: '各種ストリーミングサービスでの配信', en: 'Streaming on music services' },
            { ja: 'クロスフェード動画の制作・公開', en: 'Making and publishing the crossfade (XFD) video' },
            { ja: 'SNS・公式サイト等での宣伝', en: 'Promotion on social media, official websites, etc.' },
            { ja: 'アルバム制作に必要なマスタリング・音量調整', en: 'Mastering and level adjustment needed for the album' },
            { ja: '上記の実施に必要な製造業者・配信事業者等への提供および利用許諾', en: 'Providing the tracks to, and sublicensing them to, manufacturers, distributors, etc. as needed for the above' }
          ]
        },
        { ja: '本アルバムと無関係な企画、別作品への収録、その他の用途で使用する場合は、別途権利者の許可を得る。', en: 'Any use for unrelated projects, inclusion in other works or other purposes requires separate permission from the rights holder.' },
        { ja: '制作者は、既存の利用許諾を妨げない範囲で、楽曲を他の作品や音楽ゲーム等に提供できる。ただし、公開・販売・配信は個人公開解禁日以降とする。', en: 'Creators may provide their track to other works, rhythm games, etc. as long as it does not interfere with the existing licence; however, public release, sale or distribution may start only from the date artists may publish their track.' },
        { ja: '重大な規約違反がある場合、または主催者と制作者の双方が合意した場合は、当該楽曲の利用許諾を終了できる。', en: 'The licence for a track may be ended in the case of a serious breach of these terms, or by mutual agreement between the host and the creator.' }
      ]
    },
    {
      title: { ja: '採用後の公開・辞退', en: 'AFTER SELECTION' },
      items: [
        { ja: '採用楽曲は、アルバムの初回正式リリース日から1週間後以降、制作者自身で公開・販売・配信できる。予定どおりM3で頒布した場合、個人公開解禁日は2027年5月2日（予定）となる。', en: 'From one week after the album’s first official release, creators may publish, sell and distribute their selected track themselves. If the album is released at M3 as planned, this date is 2 May 2027 (planned).' },
        { ja: '採用後にやむを得ない事情で辞退を希望する場合は、速やかに運営へ相談すること。辞退について一律の違約金等は設けず、制作の進行状況に応じて個別に協議する。', en: 'If you need to withdraw after selection for unavoidable reasons, contact the organizers as soon as possible. There is no fixed penalty; each case is discussed individually according to the progress of production.' },
        { ja: '企画そのものが中止された場合は、本企画に関する利用許諾および公開制限を終了する。', en: 'If the project itself is cancelled, the licence and the publishing restrictions for this project end.' }
      ]
    },
    {
      title: { ja: '特典・頒布・その他', en: 'BENEFITS, RELEASE & OTHER' },
      items: [
        { ja: '採用者への金銭報酬および売上分配はない。採用者は採用者限定価格（1,000円）でCDを購入できる（購入は任意）。具体的な購入方法・送料は後日案内する。', en: 'There is no payment or revenue share for selected artists. Selected artists may buy the CD at the special price of ¥1,000 (optional). How to buy and shipping fees will be announced later.' },
        { ja: '採用曲数およびアルバム収録曲数は、応募状況および審査結果に応じて決定する。', en: 'The number of selected tracks and of tracks on the album is decided by the number of entries and the review.' },
        { ja: 'M3への出展が実現しなかった場合も、オンラインでのリリースを予定する。その場合、リリース日および個人公開解禁日を改めて案内する。', en: 'If we cannot exhibit at M3, an online release is still planned; the release date and the date artists may publish their tracks will be announced again.' },
        { ja: '応募者の情報は、公募の運営およびアルバム制作に必要な範囲で取り扱う。', en: 'Entrant information is handled only as far as needed to run the open call and produce the album.' }
      ]
    }
  ],

  /* a: null = TBA. Keep answers in line with the terms above. */
  faq: [
    { q: { ja: '初心者でも応募できますか？', en: 'Can beginners enter?' },
      a: { ja: '応募はどなたでも可能です。ただし、採用にあたっては一定のクオリティを運営側で判断します。', en: 'Anyone can enter. Selection, however, is based on a level of quality judged by the organizers.' } },
    { q: { ja: '海外からでも応募できますか？', en: 'Can I enter from outside Japan?' },
      a: { ja: 'はい。国籍は問いません。', en: 'Yes. Any nationality is welcome.' } },
    { q: { ja: 'BPMやジャンルに制限はありますか？', en: 'Are there BPM or genre limits?' },
      a: { ja: 'BPM・ジャンルともに指定はありません。音ゲー向けの楽曲を募集しています。', en: 'No BPM or genre restriction. We are looking for tracks suited to rhythm games.' } },
    { q: { ja: '複数曲応募できますか？', en: 'Can I submit more than one track?' },
      a: { ja: '応募は1人1曲までです。合作曲は別名義として扱います。', en: 'One track per person. A collaboration is treated as a separate artist name.' } },
    { q: { ja: '過去に作った曲でも応募できますか？', en: 'Can I submit a track I made before?' },
      a: { ja: '未公開の楽曲であれば応募できます。フル尺が公開済みの楽曲や、販売・配信済みの楽曲は応募できません。', en: 'Yes, if it is unpublished. Tracks already published in full, or already sold or distributed, cannot be entered.' } },
    { q: { ja: '制作途中の音源をSNSやDiscordに載せてもいいですか？', en: 'Can I share work in progress on social media or Discord?' },
      a: { ja: '制作途中の音源（WIP）の部分的な公開は可能です。フル尺の公開はご遠慮ください（運営への非公開提出は除きます）。', en: 'Partial WIP previews are fine. Please do not publish the full-length track (private submission to the organizers excepted).' } },
    { q: { ja: '他の公募に出している曲でも応募できますか？', en: 'Can I enter a track that is in another open call?' },
      a: { ja: '他の公募で現在審査中の楽曲は応募できません。', en: 'Not while it is under review in another open call.' } },
    { q: { ja: '合作曲でも応募できますか？', en: 'Can I submit a collaboration?' },
      a: { ja: 'はい。合作曲は別名義での応募として扱います。', en: 'Yes. A collaboration is treated as an entry under a separate artist name.' } },
    { q: { ja: 'ボーカル入り楽曲でも応募できますか？', en: 'Can I submit a track with vocals?' },
      a: { ja: 'はい。ボーカル入りの楽曲も応募できます。', en: 'Yes, tracks with vocals are welcome.' } },
    { q: { ja: '生成AIを使ってもいいですか？', en: 'Can I use generative AI?' },
      a: { ja: '楽曲および音楽素材への生成AIの使用は禁止です。', en: 'No. Generative AI may not be used in the music or any musical material.' } },
    { q: { ja: '何曲採用されますか？', en: 'How many tracks will be selected?' },
      a: { ja: '採用曲数・アルバム収録曲数は、応募状況および審査結果に応じて決定します。', en: 'The number of selected tracks and of tracks on the album depends on the entries and the review.' } },
    { q: { ja: '著作権はどうなりますか？', en: 'What happens to the copyright?' },
      a: { ja: '著作権・原盤権は制作者などの正当な権利者に残り、主催者へは譲渡されません。採用楽曲は、アルバムの制作・販売・配信・宣伝のための非独占的な利用許諾をいただきます。', en: 'Copyright and master rights stay with the rightful holders, such as the creator; nothing is transferred to the host. For selected tracks we ask for a non-exclusive licence to produce, sell, stream and promote the album.' } },
    { q: { ja: '採用後も自分の楽曲を公開できますか？', en: 'Can I still publish my track after it is selected?' },
      a: { ja: 'はい。アルバムの初回正式リリース日の1週間後から、公開・販売・配信できます（予定どおりM3で頒布した場合は2027年5月2日の予定）。', en: 'Yes, from one week after the album’s first official release (2 May 2027 if released at M3 as planned).' } },
    { q: { ja: '採用曲を他の作品や音ゲーに提供できますか？', en: 'Can I provide my selected track to other works or rhythm games?' },
      a: { ja: 'アルバムの利用許諾を妨げない範囲で提供できます。公開・販売・配信は個人公開解禁日以降となります。', en: 'Yes, as long as it does not interfere with the album licence. Public release, sale or distribution can start from the date artists may publish their track.' } },
    { q: { ja: '不採用だった曲はどうなりますか？', en: 'What happens to tracks that are not selected?' },
      a: { ja: '運営は利用権を保持しません。自由に公開・利用していただけます。', en: 'The organizers keep no rights; you are free to publish and use them.' } },
    { q: { ja: '採用報酬はありますか？', en: 'Is there a reward for selected tracks?' },
      a: { ja: '金銭報酬・売上分配はありません。採用者は限定価格1,000円でCDを購入できます（購入は任意です）。', en: 'There is no payment or revenue share. Selected artists can buy the CD at a special price of ¥1,000 (optional).' } },
    { q: { ja: 'CDは海外からでも買えますか？', en: 'Can I buy the CD from abroad?' },
      a: { ja: 'BOOTHに対応する海外転送サービス等を利用できるようにする予定です。送料・転送手数料・関税等は購入者負担となります。具体的な方法はリリース前にご案内します。', en: 'We plan to make it possible through forwarding services that support BOOTH. Shipping, forwarding fees and customs duties are paid by the buyer. Details will be announced before the release.' } },
    { q: { ja: '採用後に辞退できますか？', en: 'Can I withdraw after being selected?' },
      a: { ja: 'やむを得ない事情がある場合は、速やかに運営へご相談ください。一律の違約金等はなく、制作の進行状況に応じて個別に協議します。', en: 'If there are unavoidable reasons, please contact the organizers as soon as possible. There is no fixed penalty; each case is discussed according to the progress of production.' } },
    { q: { ja: 'M3当日に現地へ行く必要はありますか？', en: 'Do I need to attend M3 in person?' },
      a: { ja: 'いいえ。来場の必要はありません。', en: 'No, you do not need to attend.' } },
    { q: { ja: '楽曲の提出先はどこですか？', en: 'Where do I submit my track?' },
      a: { ja: '応募フォームから提出していただきます。フォームは準備中で、URLは準備ができ次第このページでお知らせします。', en: 'Through the entry form. The form is in preparation; its URL will be posted on this page once ready.' } }
  ]
};
