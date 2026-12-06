/* =====================================================================
   OPEN CALL SETTINGS — XERØ//POINT / 2027 SPRING M3
   ---------------------------------------------------------------------
   Everything the open-call page shows, in both languages. Edit only this file.

   Text: { ja: '日本語', en: 'English' }  (a plain string is used for both)
   null            -> shown as TBA
   tentative: true -> "仮 / TBC" mark
   planned: true   -> "予定 / PLANNED" mark
   Dates: 'YYYY-MM-DD' (shown as 2027.02.14)
   ===================================================================== */
window.PIXILNOISE_OPENCALL = {
  id: '2027-spring-m3',

  /* 'coming-soon' | 'open' | 'closed' | 'results'
     Check another state without publishing it: add ?preview=open to the page URL. */
  status: 'coming-soon',

  /* Discord invite URL. '' = Discord buttons disabled. */
  discordInvite: 'https://discord.gg/v8c6NS2HtG',

  /* Entry form URL. The submit button is active only when status is 'open' AND this is set. */
  submitFormUrl: '',

  /* false = terms shown as DRAFT. Set true after the final review (and update termsMeta). */
  termsFinal: false,

  shareUrl: 'https://pixilnoise.github.io/pixilnoiseweb/opencall-2027-spring-m3.html',
  share: {
    text: {
      ja: 'pixilnoise主催 ØVERCORE sound team 1st Compilation Album「XERØ//POINT」｜2027年春M3 楽曲公募',
      en: 'XERØ//POINT — ØVERCORE sound team 1st Compilation Album, hosted by pixilnoise | 2027 SPRING M3 MUSIC OPEN CALL'
    },
    hashtags: ['ØVERCORE', 'M3']
  },

  pageTitle: {
    ja: 'XERØ//POINT 楽曲公募｜2027 SPRING M3 OPEN CALL // pixilnoise',
    en: 'XERØ//POINT — 2027 SPRING M3 OPEN CALL // pixilnoise'
  },

  hero: {
    kicker: '2027 SPRING M3',
    callLabel: { ja: 'OPEN CALL / 楽曲公募', en: 'MUSIC OPEN CALL' },
    albumTitle: 'XERØ//POINT',
    team: 'ØVERCORE sound team',
    album: '1st Compilation Album',
    host: { ja: 'pixilnoise主催', en: 'Hosted by pixilnoise' },
    lead: {
      ja: '2027年春M3で頒布予定のコンピレーションアルバム「XERØ//POINT」の収録曲を募集します。対象は、音ゲー向けの未発表オリジナル楽曲（ジャンル・BPM不問）です。',
      en: 'We are looking for tracks for “XERØ//POINT”, a compilation album planned for release at M3 in spring 2027: unreleased original tracks for rhythm games, any genre, any BPM.'
    },
    /* Album artwork shown in the hero (floating, tilted). Remove to show the disc graphic instead. */
    jacket: {
      src: 'assets/opencall/xero_point_jacket.webp',
      width: 960, height: 960,
      alt: { ja: 'XERØ//POINT アルバムジャケット', en: 'XERØ//POINT album artwork' }
    },
    /* schedule keys shown as the two dates in the hero */
    startKey: 'open',
    deadlineKey: 'deadline'
  },

  statusNotes: {
    'coming-soon': {
      ja: '募集準備中です。応募フォームの完成と規約の最終確認後に、正式に募集を開始します。',
      en: 'In preparation. Submissions open officially once the entry form is ready and the terms have had their final review.'
    },
    open: { ja: '楽曲を募集中です。', en: 'Submissions are open.' },
    closed: { ja: '応募の受付は終了しました。ご応募ありがとうございました。', en: 'Submissions are closed. Thank you for your entries.' },
    results: { ja: '選考結果を通知しました。', en: 'The results have been sent.' }
  },
  results: { url: '' },

  /* Page order. Built-in: about, requirements, schedule, submit, release, terms, faq */
  sections: ['about', 'requirements', 'schedule', 'submit', 'release', 'terms', 'faq'],

  /* CONCEPT — what kind of track we are looking for (shown large at the top of ABOUT). */
  concept: {
    label: 'CONCEPT',
    statement: {
      ja: '「もしこの曲が音ゲーに収録されたら、ぜひ遊んでみたい」——そう思える楽曲を募集しています。',
      en: '“If this track were in a rhythm game, I’d want to play it.” — that is the kind of track we are looking for.'
    },
    body: [
      {
        ja: '想定するのは、実在の音楽ゲームでも、まだどこにもない架空の音楽ゲームでも構いません。譜面が目に浮かぶような展開、思わず手が動くフレーズ、一度聴いたら選曲画面で探したくなる個性——あなたが思い描く「収録曲」を形にしてください。',
        en: 'Imagine it in a real rhythm game or in one that does not exist yet. A build-up you can already see as a chart, phrases that make your hands move, a character that makes people look for it on the song-select screen — give shape to the “featured track” you have in mind.'
      },
      {
        ja: 'そして、楽曲ごとにそれぞれの世界観を作り込んでください。曲名や楽曲コメントに込めた設定・ストーリー・情景まで含めて、一つの作品として楽しめる楽曲をお待ちしています。',
        en: 'And build a world of its own for each track. Setting, story and scenery carried by the title and your track comment — we look forward to tracks that can be enjoyed as a complete work.'
      }
    ]
  },

  about: [
    {
      ja: 'pixilnoise主催 ØVERCORE sound teamによる、1st Compilation Album「XERØ//POINT」の楽曲公募です。ジャンル・BPMの指定はありません。',
      en: 'This is the open call for “XERØ//POINT”, the 1st Compilation Album by ØVERCORE sound team, hosted by pixilnoise. Any genre, any BPM.'
    },
    {
      ja: 'プロ・アマチュア、活動歴、国籍を問わず、さまざまなクリエイターの参加を歓迎します。',
      en: 'Professional or amateur, any background, any nationality — creators of all kinds are welcome.'
    }
  ],

  /* Shown large at the top of REQUIREMENTS: the conditions people decide on. */
  requirementHighlights: [
    { label: { ja: 'ジャンル・BPM', en: 'GENRE / BPM' }, value: { ja: '不問', en: 'Any' } },
    { label: { ja: '楽曲尺', en: 'LENGTH' }, value: { ja: '2〜3分程度', en: 'About 2–3 min' }, sub: { ja: '柔軟に対応します', en: 'Flexible' } },
    { label: { ja: '応募楽曲', en: 'TRACK' }, value: { ja: '未発表のオリジナル楽曲', en: 'Unreleased original' }, sub: { ja: '過去に制作した未公開曲も可', en: 'Older unpublished work OK' } },
    { label: { ja: '応募曲数', en: 'ENTRIES' }, value: { ja: '1人1曲', en: '1 per person' } },
    { label: { ja: '応募費用', en: 'ENTRY FEE' }, value: { ja: '無料', en: 'Free' } },
    { label: { ja: '生成AI', en: 'GENERATIVE AI' }, value: { ja: '楽曲・素材の生成は禁止', en: 'No AI-generated music' } }
  ],

  /* Detail rows under the highlights. */
  requirements: [
    { label: { ja: '主催', en: 'HOST' }, value: { ja: 'pixilnoise（制作：ØVERCORE sound team）', en: 'pixilnoise (production: ØVERCORE sound team)' } },
    { label: { ja: '募集テーマ', en: 'THEME' }, value: { ja: '音ゲー向けの楽曲', en: 'Tracks for rhythm games' } },
    { label: { ja: '応募楽曲', en: 'TRACK' }, value: { ja: '未発表のオリジナル楽曲。書き下ろしに限らず、過去に制作した未公開楽曲も応募できます。ボーカル入り可。', en: 'Unreleased original tracks — newly written or older unpublished work. Vocals OK.' } },
    { label: { ja: '応募できない楽曲', en: 'NOT ACCEPTED' }, value: { ja: 'フル尺が公開済みの楽曲、販売・配信済みの楽曲、他の公募で審査中の楽曲', en: 'Tracks already published in full, already sold or distributed, or under review in another open call' } },
    { label: { ja: '応募資格', en: 'ELIGIBILITY' }, value: { ja: 'プロ・アマ・国籍不問', en: 'Pro or amateur, any nationality' } },
    { label: { ja: '応募可能曲数', en: 'ENTRIES' }, value: { ja: '1人1曲（合作は別名義として扱います）', en: '1 track per person (a collaboration counts as a separate artist name)' } },
    { label: { ja: '合作楽曲', en: 'COLLABORATIONS' }, value: { ja: 'すべての制作者および必要な権利者の同意が必要です', en: 'All creators and rights holders involved must agree' } },
    { label: { ja: 'サンプル・声ネタ等', en: 'SAMPLES / VOICE' }, value: { ja: '商用利用および本アルバムでの頒布・販売・配信・宣伝が認められた素材のみ使用可。アニメ・ゲーム等から無断で抽出した素材は禁止です。', en: 'Only material licensed for commercial use and for distributing, selling, streaming and promoting this album. Material ripped from anime, games, etc. without permission is not allowed.' } },
    { label: { ja: '生成AI', en: 'GENERATIVE AI' }, value: { ja: '楽曲・音楽素材の生成は禁止。歌声合成ソフトや、ミックス・マスタリング等の制作補助ツールは使用できます（詳細は提出規約）。', en: 'Generating music or musical material is not allowed. Singing synthesizers and mixing / mastering assistants may be used (details in the terms).' } },
    { label: { ja: '審査用音源', en: 'AUDIO FOR REVIEW' }, value: { ja: 'WAV／44.1kHz以上／16bit以上（24bit推奨）', en: 'WAV / 44.1 kHz or higher / 16-bit or higher (24-bit recommended)' } },
    { label: { ja: '採用曲数', en: 'SELECTIONS' }, value: { ja: '応募状況および審査結果に応じて決定', en: 'Decided by the number of entries and the review' } },
    { label: { ja: '採用報酬', en: 'REWARD' }, value: { ja: '金銭報酬・売上分配なし（採用者限定価格1,000円でCDを購入可・任意）', en: 'No payment or revenue share (selected artists may buy the CD for ¥1,000, optional)' } },
    { label: { ja: '応募方法', en: 'HOW TO ENTER' }, value: { ja: '応募フォームから提出（フォームは準備中）', en: 'Via the entry form (in preparation)' } }
  ],

  schedule: [
    { key: 'announce', label: { ja: '企画先行告知', en: 'PROJECT ANNOUNCEMENT' }, date: '2026-12-05' },
    { key: 'open', label: { ja: '正式公募開始', en: 'SUBMISSIONS OPEN' }, date: '2026-12-14', planned: true },
    { key: 'deadline', label: { ja: '応募締切', en: 'ENTRY DEADLINE' }, date: '2027-02-14', time: '23:59 JST' },
    { key: 'review', label: { ja: '採否通知（個別）', en: 'RESULTS (INDIVIDUAL)' }, date: '2027-02-21', planned: true },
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

  /* HOW TO SUBMIT */
  steps: [
    { ja: '募集要項と提出規約を確認', en: 'Read the requirements and the terms' },
    { ja: 'Discordサーバーに参加（質問・最新情報はこちら）', en: 'Join the Discord server (questions and news)' },
    { ja: '楽曲を用意（書き下ろし・過去の未公開曲のどちらも可）', en: 'Prepare your track (newly written or older unpublished work)' },
    { ja: '応募フォームから提出（同意項目への同意が必要）', en: 'Submit through the entry form (the consent items must be accepted)' },
    { ja: '採否の通知を待つ（2027年2月21日予定・個別に通知）', en: 'Wait for the result (21 Feb 2027, planned; sent individually)' }
  ],
  submitInfo: [
    { label: { ja: 'アーティスト名義', en: 'Artist name' } },
    { label: { ja: '楽曲タイトル', en: 'Track title' } },
    { label: { ja: 'BPM', en: 'BPM' } },
    { label: { ja: 'ジャンル', en: 'Genre' } },
    { label: { ja: '楽曲ファイル', en: 'Audio file' } },
    { label: { ja: 'Discordユーザー名', en: 'Discord username' } },
    { label: { ja: '連絡先', en: 'Contact' } },
    { label: { ja: '合作メンバー情報', en: 'Collaborator details' }, conditional: true },
    { label: { ja: 'SNS・活動サイト', en: 'Social / website' }, optional: true },
    { label: { ja: '楽曲コメント（世界観・設定など）', en: 'Track comment (world, story, etc.)' }, optional: true }
  ],
  submitSpecs: [
    {
      title: { ja: '審査用音源', en: 'AUDIO FOR REVIEW' },
      items: [
        { ja: 'WAV形式', en: 'WAV' },
        { ja: '44.1kHz以上', en: '44.1 kHz or higher' },
        { ja: '16bit以上（24bit推奨）', en: '16-bit or higher (24-bit recommended)' },
        { ja: 'マスタリング済み音源可', en: 'Mastered audio is fine' },
        { ja: 'ファイル名：Artist - Title.wav', en: 'File name: Artist - Title.wav' }
      ]
    },
    {
      title: { ja: '採用後の最終音源', en: 'FINAL AUDIO (AFTER SELECTION)' },
      items: [
        { ja: 'WAV形式', en: 'WAV' },
        { ja: '44.1kHzまたは48kHz', en: '44.1 kHz or 48 kHz' },
        { ja: '24bit推奨', en: '24-bit recommended' },
        { ja: 'クリッピングのない音源', en: 'No clipping' },
        { ja: '必要に応じて未マスタリング音源を提出', en: 'Unmastered audio when requested' }
      ]
    }
  ],
  submitSpecsNote: {
    ja: 'アルバム全体の音量・音質を統一するため、運営側でマスタリングを行う場合があります。',
    en: 'To keep the level and sound consistent across the album, the organizers may master the tracks.'
  },
  consent: {
    title: { ja: '応募フォームの必須同意項目', en: 'REQUIRED CONSENT IN THE ENTRY FORM' },
    planned: true,
    items: [
      { ja: '応募楽曲は自身が制作したオリジナル作品である。', en: 'The track is an original work made by me.' },
      { ja: '使用素材について必要な利用許諾を得ている。', en: 'I hold the necessary licences for all material used.' },
      { ja: '禁止されている生成AIの使用を行っていない。', en: 'I have not used generative AI in any prohibited way.' },
      { ja: '募集要項および提出規約を確認し、同意している。', en: 'I have read and agree to the requirements and the terms.' }
    ]
  },

  /* RELEASE & BENEFITS (two blocks in one section) */
  release: {
    title: { ja: '頒布・採用特典', en: 'RELEASE & BENEFITS' },
    blocks: [
      {
        title: { ja: '頒布・配信', en: 'RELEASE' },
        rows: [
          { label: { ja: 'M3', en: 'M3' }, value: { ja: '2027年4月25日 CD先行頒布', en: 'CD first release, 25 Apr 2027' }, planned: true },
          { label: { ja: 'オンライン', en: 'ONLINE' }, value: { ja: '2027年4月26日（M3翌日）から販売・配信開始', en: 'Sales and streaming from 26 Apr 2027 (the day after M3)' }, planned: true },
          { label: { ja: 'BOOTH', en: 'BOOTH' }, value: { ja: 'CD通販・デジタル販売', en: 'CD mail order and digital sales' } },
          { label: { ja: 'Bandcamp', en: 'BANDCAMP' }, value: { ja: 'デジタル販売', en: 'Digital sales' } },
          { label: { ja: 'ストリーミング', en: 'STREAMING' }, value: { ja: 'Spotify、Apple Music等', en: 'Spotify, Apple Music and others' } }
        ],
        notes: [
          { ja: '配信サービス側の審査等により、配信開始日が前後する可能性があります。', en: 'The streaming start date may shift depending on review by the distribution services.' },
          { ja: 'M3への出展が実現しなかった場合も、オンラインでのリリースを予定しています。その場合は、リリース日および個人公開解禁日を改めてご案内します。', en: 'If we cannot exhibit at M3, an online release is still planned; the release date and the date artists may publish their tracks will be announced again.' }
        ]
      },
      {
        title: { ja: '採用特典・CD購入', en: 'BENEFITS & CD' },
        rows: [
          { label: { ja: '金銭報酬・売上分配', en: 'PAYMENT / REVENUE SHARE' }, value: { ja: 'なし', en: 'None' } },
          { label: { ja: '採用者限定価格', en: 'PRICE FOR SELECTED ARTISTS' }, value: { ja: '1,000円（購入は任意）', en: '¥1,000 (optional)' } },
          { label: { ja: '通常頒布価格', en: 'REGULAR PRICE' }, value: { ja: '1,500〜2,000円', en: '¥1,500–2,000' }, planned: true },
          { label: { ja: '受け取り', en: 'PICK-UP' }, value: { ja: 'M3会場での直接受取も可能', en: 'Can be picked up in person at M3' } },
          { label: { ja: '国内配送', en: 'SHIPPING IN JAPAN' }, value: { ja: '送料は購入者負担', en: 'Shipping paid by the buyer' } },
          { label: { ja: '海外からの購入', en: 'FROM ABROAD' }, value: { ja: 'BOOTHに対応する海外転送サービス等を利用できるようにします。送料・転送手数料・関税等は購入者負担です。', en: 'To be possible through forwarding services that support BOOTH. Shipping, forwarding fees and customs duties are paid by the buyer.' }, planned: true }
        ],
        notes: [
          { ja: '具体的な購入方法・送料は、リリース前にご案内します。', en: 'How to buy and shipping fees will be announced before the release.' }
        ]
      }
    ]
  },

  /* TERMS. keyTerms are always visible; groups open as accordions. */
  termsMeta: {
    version: { ja: 'Ver.0.4（草案）', en: 'Ver. 0.4 (draft)' },
    updated: '2026-12-05'
  },
  keyTerms: [
    { ja: '金銭報酬・売上分配はありません（採用者は限定価格1,000円でCDを購入可・任意）。', en: 'There is no payment or revenue share (selected artists may buy the CD for ¥1,000, optional).' },
    { ja: '著作権・原盤権は正当な権利者に帰属し、主催者へは譲渡されません。', en: 'Copyright and master rights stay with their rightful holders; nothing is transferred to the host.' },
    { ja: '採用楽曲は非独占的な利用許諾となります（期限なし・全世界・本アルバムに関連する活動に限定）。', en: 'Selected tracks are licensed non-exclusively (no time limit, worldwide, only for activities related to this album).' },
    { ja: '生成AIによる楽曲・音楽素材の生成は禁止です。', en: 'Music or musical material generated by AI is not allowed.' },
    { ja: 'アニメ・映画・ゲーム・既存楽曲等から無断で抽出した音声・音楽素材は使用できません。', en: 'Audio or music ripped from anime, films, games, existing songs, etc. without permission may not be used.' },
    { ja: '選考結果の通知まで、二重応募・フル尺の一般公開・販売・配信はできません。', en: 'Until the result is sent: no entering elsewhere, no public full-length release, no sale or distribution.' },
    { ja: '採用楽曲の個人公開は、初回正式リリース日の1週間後から（予定どおりの場合 2027年5月2日）。', en: 'Selected artists may publish their track from one week after the first official release (2 May 2027 if all goes as planned).' }
  ],
  terms: [
    {
      title: { ja: '応募楽曲', en: 'ENTRIES' },
      items: [
        { ja: '応募楽曲は、応募者自身が制作した未発表のオリジナル楽曲であること。今回の公募に向けた書き下ろし楽曲に限らず、過去に制作した未公開楽曲も、募集条件を満たしていれば応募できる。', en: 'Entries must be unreleased original tracks made by the entrant. Besides tracks written for this call, older unpublished tracks may be entered if they meet the conditions.' },
        { ja: '既にフル尺が公開されている楽曲、販売・配信済みの楽曲、および他の公募で現在審査中の楽曲は応募できない。', en: 'Tracks already published in full, already sold or distributed, or currently under review in another open call cannot be entered.' },
        { ja: '第三者の著作権その他の権利を侵害していないこと。', en: 'Entries must not infringe the copyright or any other rights of third parties.' },
        { ja: '合作楽曲を応募する場合は、すべての制作者および必要な権利者から、応募・収録・販売・配信および本規約への同意を得ていること。', en: 'For a collaboration, all creators and other necessary rights holders must have agreed to the entry, inclusion, sale, distribution and these terms.' }
      ]
    },
    {
      title: { ja: '応募期間中の楽曲の取り扱い', en: 'DURING THE OPEN CALL' },
      items: [
        { ja: '応募楽曲は、選考結果が通知されるまで、他の公募への二重応募、フル尺の一般公開、販売・配信を禁止する（運営への非公開提出を除く）。', en: 'Until the result is sent, an entered track may not be entered in another open call, published in full, sold or distributed (private submission to the organizers excepted).' },
        { ja: '制作途中の音源（WIP）の部分的な公開は引き続き認める。', en: 'Partial previews of work in progress (WIP) remain allowed.' },
        { ja: '不採用となった楽曲について、運営は利用権を保持せず、制作者は自由に公開・利用できる。', en: 'For tracks not selected, the organizers keep no rights of use and the creator may publish and use them freely.' }
      ]
    },
    {
      title: { ja: 'サンプリング・音声素材', en: 'SAMPLES & VOICE MATERIAL' },
      items: [
        { ja: 'サンプルパック、ループ素材、声ネタ、ボーカル素材等の使用は、商用利用および本アルバムでの頒布・販売・配信・宣伝に必要な利用許諾が得られている場合に限り認める。', en: 'Sample packs, loops, voice samples, vocal material, etc. may be used only if licensed for commercial use and for distributing, selling, streaming and promoting this album.' },
        { ja: 'アニメ、映画、ゲーム、動画、既存楽曲等から無断で抽出した音声・音楽素材の使用は禁止する。加工の有無は問わない。', en: 'Audio or music extracted without permission from anime, films, games, videos, existing songs, etc. may not be used, whether processed or not.' },
        { ja: '応募者は、使用素材の利用規約を事前に確認し、必要な権利処理を行うこと。', en: 'Entrants must check the licence of every material in advance and clear the necessary rights.' },
        { ja: '運営が必要と判断した場合、使用素材の出典や利用許諾を確認できる情報の提出を求める場合がある。', en: 'When the organizers consider it necessary, they may ask for information showing the source and licence of the material used.' },
        { ja: '権利上の問題が確認された場合は、楽曲の修正依頼、選考対象からの除外、採用の取り消し等を行う場合がある。', en: 'If a rights problem is found, the organizers may ask for changes, exclude the track from review, or cancel its selection.' }
      ]
    },
    {
      title: { ja: '生成AI', en: 'GENERATIVE AI' },
      items: [
        { ja: '生成AIによる楽曲生成および音楽素材の生成は禁止する。', en: 'Generating music or musical material with generative AI is not allowed.' },
        {
          ja: '人間による作曲・編曲・打ち込みを前提とした歌声合成ソフトや、ミックス・マスタリング等の制作補助ツールの使用は認める。', en: 'Singing synthesizers that rely on human composition, arrangement and programming, and production aids such as mixing / mastering tools, may be used.',
          listTitle: { ja: '使用可能', en: 'ALLOWED' }, listKind: 'ok',
          list: [
            { ja: 'VOCALOID', en: 'VOCALOID' },
            { ja: 'Synthesizer V', en: 'Synthesizer V' },
            { ja: 'UTAU', en: 'UTAU' },
            { ja: '商用利用可能なサンプルパック', en: 'Sample packs licensed for commercial use' },
            { ja: 'Splice等の正規ライセンス素材', en: 'Properly licensed material such as Splice' },
            { ja: 'AIを利用したミックス・マスタリング補助機能（Ozone Master Assistant等）', en: 'AI-assisted mixing / mastering features (e.g. Ozone Master Assistant)' }
          ]
        },
        {
          ja: '以下の使用は禁止する。', en: 'The following are not allowed:',
          listTitle: { ja: '使用禁止', en: 'NOT ALLOWED' }, listKind: 'ng',
          list: [
            { ja: 'SunoやUdio等による楽曲生成', en: 'Generating tracks with Suno, Udio, etc.' },
            { ja: '生成AIによる声ネタ・音楽素材の生成', en: 'Generating voice samples or musical material with AI' },
            { ja: '生成AIによるメロディ・伴奏・楽曲の生成', en: 'Generating melodies, accompaniment or tracks with AI' },
            { ja: '他者の声を無断で複製・再現した音声素材', en: 'Voice material that copies or imitates someone’s voice without permission' },
            { ja: '必要な利用許諾を得ていない素材', en: 'Any material without the necessary licence' }
          ]
        },
        { ja: '使用可能なツールについても、各製品および音声ライブラリの利用規約を遵守すること。', en: 'Allowed tools must also be used in line with the terms of each product and voice library.' },
        { ja: '使用してよいか判断が難しい場合は、応募前にDiscordで運営へ問い合わせること。', en: 'If you are unsure whether something is allowed, ask the organizers on Discord before entering.' },
        { ja: '本企画の一部の告知画像およびDiscordアイコンには生成AIを使用している。最終的なアルバムジャケットは人間のクリエイターが制作する。', en: 'Some announcement images and the Discord icon of this project were made with generative AI. The final album artwork will be made by a human creator.' }
      ]
    },
    {
      title: { ja: '審査・選考', en: 'REVIEW' },
      items: [
        { ja: '楽曲の完成度、独創性、音楽ゲームとの親和性、アルバム全体との相性などを総合的に判断する。', en: 'Tracks are judged as a whole on finish, originality, fit with rhythm games and fit with the album.' },
        { ja: '採用曲数およびアルバム収録曲数は、応募状況および審査結果に応じて決定する。', en: 'The number of selected tracks and of tracks on the album is decided by the entries and the review.' },
        { ja: '採否は応募者に個別に通知し、原則として個別の審査講評は行わない。', en: 'Each entrant is told the result individually; as a rule, no individual feedback is given.' }
      ]
    },
    {
      title: { ja: '著作権・利用許諾', en: 'COPYRIGHT & LICENCE' },
      items: [
        { ja: '楽曲の著作権および原盤権は正当な権利者に帰属し、主催者への権利譲渡は行わない。', en: 'Copyright and master rights of each track remain with their rightful holders; no rights are transferred to the host.' },
        { ja: '採用楽曲について、主催者は以下の条件で非独占的な利用許諾を得る。利用許諾期間：期限なし／対象地域：全世界／利用目的：XERØ//POINTの制作、販売、頒布、配信および宣伝活動。', en: 'For selected tracks, the host obtains a non-exclusive licence. Term: no time limit / Territory: worldwide / Purpose: production, sale, distribution, streaming and promotion of XERØ//POINT.' },
        {
          ja: '具体的な利用範囲は以下のとおりとする。', en: 'The licence covers:',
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
        { ja: '制作者は、既存の利用許諾を妨げない範囲で、楽曲を他の作品や音楽ゲーム等に提供できる。ただし、公開・販売・配信は個人公開解禁日以降とする。', en: 'Creators may provide their track to other works, rhythm games, etc. as long as this does not interfere with the existing licence; public release, sale or distribution may start only from the date artists may publish their track.' },
        { ja: 'YouTube Content ID等の著作権管理サービスへの登録により、本企画の公式動画、クロスフェード動画、配信、宣伝活動等に支障が生じないようにすること。', en: 'Registering a track with YouTube Content ID or similar services must not interfere with this project’s official videos, crossfade video, streaming or promotion.' },
        { ja: '権利申し立てが発生した場合は、制作者に解除等の対応を依頼する場合がある。', en: 'If a claim occurs, the creator may be asked to release it.' },
        { ja: '重大な規約違反がある場合、または主催者と制作者の双方が合意した場合は、当該楽曲の利用許諾を終了できる。', en: 'The licence for a track may be ended in the case of a serious breach of these terms, or by mutual agreement between the host and the creator.' }
      ]
    },
    {
      title: { ja: '音源の提出・マスタリング', en: 'AUDIO & MASTERING' },
      items: [
        { ja: '審査用音源および採用後の最終音源は、「応募方法」に記載の仕様で提出する。', en: 'Audio for review and the final audio are submitted in the formats listed under “How to submit”.' },
        { ja: 'アルバム全体の音量・音質を統一するため、運営側でマスタリングを行う場合がある。', en: 'To keep the level and sound consistent across the album, the organizers may master the tracks.' }
      ]
    },
    {
      title: { ja: '採用後の公開・辞退', en: 'AFTER SELECTION' },
      items: [
        { ja: '採用楽曲は、アルバムの初回正式リリース日から1週間後以降、制作者自身で公開・販売・配信できる。予定どおりM3で頒布した場合、個人公開解禁日は2027年5月2日（予定）となる。', en: 'From one week after the album’s first official release, creators may publish, sell and distribute their selected track themselves. If released at M3 as planned, this date is 2 May 2027 (planned).' },
        { ja: '採用後にやむを得ない事情で辞退を希望する場合は、速やかに運営へ相談すること。辞退について一律の違約金等は設けず、制作の進行状況に応じて個別に協議する。', en: 'If you need to withdraw after selection for unavoidable reasons, contact the organizers as soon as possible. There is no fixed penalty; each case is discussed individually according to the progress of production.' },
        { ja: '企画そのものが中止された場合は、本企画に関する利用許諾および公開制限を終了する。', en: 'If the project itself is cancelled, the licence and the publishing restrictions for this project end.' }
      ]
    },
    {
      title: { ja: '特典・頒布・その他', en: 'BENEFITS, RELEASE & OTHER' },
      items: [
        { ja: '採用者への金銭報酬および売上分配はない。採用者は採用者限定価格（1,000円）でCDを購入できる（購入は任意）。具体的な購入方法・送料は後日案内する。', en: 'There is no payment or revenue share for selected artists. Selected artists may buy the CD at the special price of ¥1,000 (optional). How to buy and shipping fees will be announced later.' },
        { ja: 'M3への出展が実現しなかった場合も、オンラインでのリリースを予定する。その場合、リリース日および個人公開解禁日を改めて案内する。', en: 'If we cannot exhibit at M3, an online release is still planned; the release date and the date artists may publish their tracks will be announced again.' },
        { ja: '応募者の情報は、公募の運営およびアルバム制作に必要な範囲で取り扱う。', en: 'Entrant information is handled only as far as needed to run the open call and produce the album.' }
      ]
    }
  ],

  /* FAQ in groups. Keep answers in line with the terms. a: null = TBA. */
  faq: [
    {
      title: { ja: '応募について', en: 'ENTERING' },
      items: [
        { q: { ja: '誰でも応募できますか？（初心者・海外から）', en: 'Can anyone enter? (beginners, from abroad)' },
          a: { ja: 'プロ・アマ・国籍を問わず応募できます。ただし、採用にあたっては一定のクオリティを運営側で判断します。', en: 'Yes — pro or amateur, any nationality. Selection, however, is based on a level of quality judged by the organizers.' } },
        { q: { ja: 'ジャンルやBPM、ボーカル入りに制限はありますか？', en: 'Any limits on genre, BPM or vocals?' },
          a: { ja: 'ジャンル・BPMの指定はなく、ボーカル入りの楽曲も応募できます。音ゲー向けの楽曲を募集しています。', en: 'No genre or BPM restriction, and tracks with vocals are welcome. We are looking for tracks suited to rhythm games.' } },
        { q: { ja: '過去に作った曲や、他の公募に出した曲でも応募できますか？', en: 'Can I enter an older track, or one from another open call?' },
          a: { ja: '未公開の楽曲であれば、過去に制作したものも応募できます。フル尺が公開済み、販売・配信済み、または他の公募で現在審査中の楽曲は応募できません。', en: 'Older tracks are fine if unpublished. Tracks already published in full, sold or distributed, or under review in another open call cannot be entered.' } },
        { q: { ja: '応募した曲をSNSなどで公開してもいいですか？', en: 'Can I share my entered track on social media?' },
          a: { ja: '選考結果の通知までは、フル尺の一般公開・販売・配信、他の公募への二重応募はできません。制作途中の音源（WIP）の部分的な公開は可能です。', en: 'Until the result is sent, no public full-length release, sale, distribution or entry elsewhere. Partial WIP previews are fine.' } },
        { q: { ja: '複数曲や合作曲で応募できますか？', en: 'Can I enter several tracks, or a collaboration?' },
          a: { ja: '応募は1人1曲までです。合作曲は別名義として扱い、すべての制作者および必要な権利者の同意が必要です。', en: 'One track per person. A collaboration counts as a separate artist name and needs the agreement of all creators and rights holders.' } },
        { q: { ja: '何曲採用されますか？審査基準は？', en: 'How many tracks are selected, and how?' },
          a: { ja: '採用曲数は応募状況と審査結果に応じて決定します。完成度、独創性、音楽ゲームとの親和性、アルバム全体との相性などを総合的に判断します。採否は個別に通知し、原則として審査講評は行いません。', en: 'It depends on the entries and the review. We judge finish, originality, fit with rhythm games and fit with the album as a whole. Results are sent individually; as a rule there is no feedback.' } },
        { q: { ja: '楽曲の提出先はどこですか？', en: 'Where do I submit my track?' },
          a: { ja: '応募フォームから提出していただきます。フォームは準備中で、URLは準備ができ次第このページでお知らせします。', en: 'Through the entry form. The form is in preparation; its URL will be posted on this page once ready.' } }
      ]
    },
    {
      title: { ja: '素材・ツールについて', en: 'MATERIAL & TOOLS' },
      items: [
        { q: { ja: '声ネタやサンプルパックを使用してもいいですか？', en: 'Can I use voice samples or sample packs?' },
          a: { ja: 'はい。Spliceや市販のサンプルパックなど、商用利用および本アルバムでの販売・配信が認められている素材は使用可能です。ただし、アニメやゲーム等から無断で抽出した素材は使用できません。', en: 'Yes — material such as Splice or commercial sample packs that is licensed for commercial use and for selling and streaming this album. Material ripped from anime, games, etc. without permission may not be used.' } },
        { q: { ja: '使用したサンプル素材の報告は必要ですか？', en: 'Do I have to list the samples I used?' },
          a: { ja: '原則としてすべての素材を報告する必要はありません。ただし、運営から確認を求められた場合は、素材の出典や利用許諾をご提示ください。', en: 'As a rule, no. If the organizers ask, please show the source and licence of the material.' } },
        { q: { ja: 'VOCALOIDやSynthesizer Vは使用できますか？', en: 'Can I use VOCALOID or Synthesizer V?' },
          a: { ja: 'はい。各ソフトウェアおよび音声ライブラリの利用規約を遵守し、必要な利用許諾を有している場合は使用可能です。', en: 'Yes, as long as you follow the terms of each software and voice library and hold the necessary licences.' } },
        { q: { ja: 'AI搭載のプラグインは使用できますか？', en: 'Can I use AI-powered plugins?' },
          a: { ja: 'ミックス・マスタリング等の制作補助を目的としたツールは使用可能です。ただし、生成AIによる楽曲や音楽素材の生成は禁止します。判断が難しい場合は、応募前にDiscordで運営へお問い合わせください。', en: 'Tools that assist production, such as mixing and mastering, are fine. Generating music or musical material with AI is not allowed. If unsure, ask the organizers on Discord before entering.' } }
      ]
    },
    {
      title: { ja: '採用後について', en: 'AFTER SELECTION' },
      items: [
        { q: { ja: '著作権はどうなりますか？他の作品に提供できますか？', en: 'What about copyright? Can I give the track to other works?' },
          a: { ja: '著作権・原盤権は制作者などの正当な権利者に残り、主催者へは譲渡されません。採用楽曲は、アルバムに関連する活動のための非独占的な利用許諾をいただきます。アルバムの利用許諾を妨げない範囲で他の作品や音ゲーにも提供できますが、公開・販売・配信は個人公開解禁日以降となります。', en: 'Copyright and master rights stay with the rightful holders, such as the creator; nothing is transferred to the host. We ask for a non-exclusive licence for album-related activities. You may provide the track to other works or rhythm games as long as it does not interfere with that licence, but public release, sale or distribution can start only from the date artists may publish their track.' } },
        { q: { ja: '採用・不採用のあと、自分の曲を公開できますか？', en: 'Can I publish my track after the result?' },
          a: { ja: '採用曲は、アルバムの初回正式リリース日の1週間後から公開・販売・配信できます（予定どおりM3で頒布した場合は2027年5月2日）。不採用の曲は自由に公開・利用できます。', en: 'Selected tracks: from one week after the album’s first official release (2 May 2027 if released at M3 as planned). Tracks not selected: freely, straight away.' } },
        { q: { ja: '採用報酬はありますか？', en: 'Is there a reward?' },
          a: { ja: '金銭報酬・売上分配はありません。採用者は限定価格1,000円でCDを購入できます（購入は任意です）。', en: 'There is no payment or revenue share. Selected artists can buy the CD for ¥1,000 (optional).' } },
        { q: { ja: 'CDは海外からでも買えますか？', en: 'Can I buy the CD from abroad?' },
          a: { ja: 'BOOTHに対応する海外転送サービス等を利用できるようにする予定です。送料・転送手数料・関税等は購入者負担となります。具体的な方法はリリース前にご案内します。', en: 'We plan to make it possible through forwarding services that support BOOTH. Shipping, forwarding fees and customs duties are paid by the buyer. Details will be announced before the release.' } },
        { q: { ja: '採用後に辞退できますか？', en: 'Can I withdraw after being selected?' },
          a: { ja: 'やむを得ない事情がある場合は、速やかに運営へご相談ください。一律の違約金等はなく、制作の進行状況に応じて個別に協議します。', en: 'If there are unavoidable reasons, contact the organizers as soon as possible. There is no fixed penalty; each case is discussed according to the progress of production.' } },
        { q: { ja: 'M3当日に現地へ行く必要はありますか？', en: 'Do I need to attend M3?' },
          a: { ja: 'いいえ。来場の必要はありません。', en: 'No, you do not need to attend.' } }
      ]
    }
  ]
};
