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
  status: 'open',

  /* Discord invite URL. '' = Discord buttons disabled. */
  discordInvite: 'https://discord.gg/v8c6NS2HtG',

  /* 'discord' = entries go through the official Discord server. The entry form is published
     ONLY inside the server: do not put its URL on this website.
     Buttons: "Discordに参加して応募" + "応募方法を見る" (scrolls to HOW TO SUBMIT). */
  submitVia: 'discord',
  /* Shown under the entry buttons (hero, HOW TO SUBMIT, bottom) while entries are accepted. */
  submitNote: {
    ja: '楽曲の応募には公式Discordサーバーへの参加が必要です。応募フォームはサーバー内にて公開しております。',
    en: 'Joining our official Discord server is required to submit your track. The submission form is available within the server.'
  },

  /* Entry form URL — only used when submitVia is not 'discord'. Keep it empty. */
  submitFormUrl: '',

  /* false = terms shown as DRAFT. Set true after the final review (and update termsMeta). */
  termsFinal: true,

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

  /* Extra line under the hero buttons per status (null / missing = none). */
  statusNotes: {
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
    },
    {
      ja: '現時点では、10曲ずつの2作品、合計20曲程度の収録を予定しています。ただし、応募状況や審査結果、制作の進行状況に応じて、収録曲数およびリリース形式が変更となる場合があります。第1弾にはØVERCORE sound team所属メンバーの楽曲を比較的多く収録する予定です。チーム所属メンバーの収録枠と公募枠は別に設け、公募楽曲については公平な選考を行います。',
      en: 'At this point, we plan two releases of 10 tracks each — about 20 tracks in total. The number of tracks and the release format may change depending on the entries, the review results and the progress of production. The first release is planned to feature a relatively large number of tracks by ØVERCORE sound team members. Slots for team members and slots for the open call are kept separate, and open-call tracks are selected fairly.'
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
    { label: { ja: '応募資格', en: 'ELIGIBILITY' }, value: { ja: 'プロ・アマ・国籍不問（未成年の方は法定代理人の同意が必要）', en: 'Pro or amateur, any nationality (minors need the consent of a parent or legal guardian)' } },
    { label: { ja: '応募可能曲数', en: 'ENTRIES' }, value: { ja: '1人1曲（合作は別名義として扱います）', en: '1 track per person (a collaboration counts as a separate artist name)' } },
    { label: { ja: '合作楽曲', en: 'COLLABORATIONS' }, value: { ja: 'すべての制作者および必要な権利者の同意が必要です', en: 'All creators and rights holders involved must agree' } },
    { label: { ja: 'サンプル・声ネタ等', en: 'SAMPLES / VOICE' }, value: { ja: '商用利用および本アルバムでの頒布・販売・配信・宣伝が認められた素材のみ使用可。アニメ・ゲーム等から無断で抽出した素材は禁止です。', en: 'Only material licensed for commercial use and for distributing, selling, streaming and promoting this album. Material ripped from anime, games, etc. without permission is not allowed.' } },
    { label: { ja: '生成AI', en: 'GENERATIVE AI' }, value: { ja: '楽曲・音楽素材の生成は禁止。歌声合成ソフトや、ミックス・マスタリング等の制作補助ツールは使用できます（詳細は提出規約）。', en: 'Generating music or musical material is not allowed. Singing synthesizers and mixing / mastering assistants may be used (details in the terms).' } },
    { label: { ja: '審査用音源', en: 'AUDIO FOR REVIEW' }, value: { ja: 'WAV／44.1kHz以上／16bit以上（24bit推奨）', en: 'WAV / 44.1 kHz or higher / 16-bit or higher (24-bit recommended)' } },
    { label: { ja: '収録構成', en: 'ALBUM STRUCTURE' }, value: { ja: '現時点では10曲ずつの2作品、合計20曲程度を予定（応募状況・審査結果・制作の進行状況により、収録曲数およびリリース形式が変更となる場合があります）', en: 'At this point, two releases of 10 tracks each, about 20 tracks in total (the number of tracks and the release format may change depending on the entries, the review results and the progress of production)' } },
    { label: { ja: '採用曲数', en: 'SELECTIONS' }, value: { ja: 'チーム所属メンバーの収録枠とは別に公募枠を設け、応募状況および審査結果に応じて決定', en: 'Open-call slots are separate from the team members’ slots; the number is decided by the entries and the review' } },
    { label: { ja: '審査', en: 'REVIEW' }, value: { ja: '運営による審査に加え、外部コンポーザーをゲスト審査員として迎えた審査を実施予定（詳細は後日発表）。先着順ではなく、総合的に判断します。採用楽曲には審査員によるコメント・講評を提供予定（不採用楽曲への個別の講評はなし）', en: 'In addition to the organizers, external composers are planned to join as guest judges (details to be announced). Not first come, first served — tracks are judged as a whole. Comments and feedback from the judges are planned for selected tracks only (no individual feedback for tracks not selected)' } },
    { label: { ja: '費用・報酬', en: 'COSTS & REWARD' }, value: { ja: '制作・CD製造・宣伝・頒布・配信等の費用は原則運営側が負担（参加者の費用負担なし）。アルバムの収益は運営側に帰属し、金銭報酬・収益分配はなし（採用者限定価格1,000円でCDを購入可・任意）', en: 'The organizers generally cover production, CD manufacturing, promotion, distribution and release costs (no cost to participants). Album revenue is retained by the organizers; no payment or revenue share (selected artists may buy the CD for ¥1,000, optional)' } },
    { label: { ja: '応募方法', en: 'HOW TO ENTER' }, value: { ja: '公式Discordサーバーに参加し、サーバー内で公開している応募フォームから提出', en: 'Join the official Discord server and submit through the entry form available within the server' } },
    { label: { ja: 'Discordサーバー', en: 'DISCORD SERVER' }, value: { ja: '参加必須。審査結果の通知まで参加が必要です（採用者は企画終了および必要な手続きの完了まで）', en: 'Required. Stay in the server until the results are announced (selected artists: until the project and all necessary procedures are complete)' } }
  ],

  schedule: [
    { key: 'announce', label: { ja: '企画先行告知', en: 'PROJECT ANNOUNCEMENT' }, date: '2026-12-05' },
    { key: 'open', label: { ja: '正式公募開始', en: 'SUBMISSIONS OPEN' }, date: '2026-12-07' },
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
    { ja: '募集要項と提出規約を確認（未成年の方は法定代理人の同意が必要）', en: 'Read the requirements and the terms (minors need the consent of a parent or legal guardian)' },
    { ja: '公式Discordサーバーに参加（応募に必須・質問や最新情報もこちら）', en: 'Join the official Discord server (required to enter; questions and news too)' },
    { ja: '楽曲を用意（書き下ろし・過去の未公開曲のどちらも可）', en: 'Prepare your track (newly written or older unpublished work)' },
    { ja: 'サーバー内で公開している応募フォームから提出（同意項目への同意が必要）', en: 'Submit through the entry form available within the server (the consent items must be accepted)' },
    { ja: '採否の通知を待つ（2027年2月21日予定・個別に通知）。通知まではサーバーから退出しないでください', en: 'Wait for the result (21 Feb 2027, planned; sent individually). Please stay in the server until then' }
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
          { label: { ja: '制作費用', en: 'PRODUCTION COSTS' }, value: { ja: '原則として運営側が負担（参加者の費用負担なし）', en: 'Generally covered by the organizers (no cost to participants)' } },
          { label: { ja: '金銭報酬・収益分配', en: 'PAYMENT / REVENUE SHARE' }, value: { ja: 'なし（アルバムの収益は運営側に帰属）', en: 'None (album revenue is retained by the organizers)' } },
          { label: { ja: '審査員によるコメント・講評', en: 'COMMENTS & FEEDBACK FROM THE JUDGES' }, value: { ja: '採用楽曲に提供', en: 'Provided for selected tracks' }, planned: true },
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
    version: { ja: 'Ver.1.1（正式版）', en: 'Ver. 1.1 (final)' },
    updated: '2026-12-07'
  },
  keyTerms: [
    { ja: '応募には公式Discordサーバーへの参加が必須です（応募フォームはサーバー内で公開）。審査結果の通知まではサーバーに参加したままにしてください。', en: 'Joining the official Discord server is required to enter (the entry form is available within the server). Stay in the server until the results are announced.' },
    { ja: '制作・頒布等の費用は原則として運営側が負担し、参加者の費用負担はありません。アルバムの収益は運営側に帰属し、金銭報酬・収益分配はありません（採用者は限定価格1,000円でCDを購入可・任意）。', en: 'The organizers generally cover production and release costs; participants pay nothing. Album revenue is retained by the organizers; there is no payment or revenue share (selected artists may buy the CD for ¥1,000, optional).' },
    { ja: '未成年の方は、すべての応募条件について法定代理人の同意を得たうえでご応募ください。', en: 'Minors must obtain the consent of a parent or legal guardian regarding all terms before entering.' },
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
      title: { ja: 'Discordサーバーへの参加', en: 'JOINING THE DISCORD SERVER' },
      items: [
        { ja: '応募後のご連絡、審査結果の通知、採用楽曲の調整および各種確認を円滑に行うため、本企画への応募には公式Discordサーバーへの参加が必須となります。', en: 'Joining our official Discord server is required to participate in this project. Discord will be used for submission-related communication, selection results, track adjustments, and other necessary confirmations.' },
        { ja: '応募フォームは公式Discordサーバー内にて公開しております。', en: 'The submission form is available within the official Discord server.' },
        { ja: '応募者は、審査結果の通知までサーバーに参加していただく必要があります。', en: 'Applicants must remain in the server until the selection results are announced.' },
        { ja: '採用された方は、企画終了および必要な手続きが完了するまでサーバーから退出しないようお願いいたします。', en: 'Selected artists must remain in the server until the project and all necessary procedures have been completed.' }
      ]
    },
    {
      title: { ja: '未成年者の応募', en: 'APPLICANTS WHO ARE MINORS' },
      items: [
        { ja: '未成年の方が本企画に応募する場合は、募集要項および提出規約のすべての内容をご確認いただいたうえで、親権者、未成年後見人その他の法定代理人の同意を得る必要があります。', en: 'Applicants who are minors under the laws applicable to them must obtain consent from their parent or legal guardian before submitting a track, after reviewing all submission guidelines and terms.' },
        {
          ja: '特に、以下の事項について十分にご確認いただくようお願いいたします。', en: 'In particular, please ensure that your parent or legal guardian understands and agrees to the following:',
          list: [
            { ja: '楽曲の収録に伴う利用許諾', en: 'Permission to use the submitted track as part of the album' },
            { ja: 'アルバムの制作・販売・配信', en: 'Album production, sales, and distribution' },
            { ja: '制作費用の負担および収益の取り扱い', en: 'Production costs and revenue arrangements' },
            { ja: '参加者への報酬および収益分配がないこと', en: 'The absence of compensation and revenue sharing for participants' },
            { ja: '採用後の楽曲公開および利用に関する条件', en: 'Conditions regarding the release and use of selected tracks' }
          ]
        },
        { ja: '未成年の方は、上記の事項を含むすべての応募条件について法定代理人の同意を得たうえでご応募ください。', en: 'Minor applicants must obtain consent from their parent or legal guardian regarding all applicable terms before submitting their tracks.' },
        { ja: '必要に応じて、運営側から同意の確認をお願いする場合がございます。', en: 'The organizers may request confirmation of such consent when necessary.' }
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
        { ja: '本企画では、運営による審査に加え、外部コンポーザーをゲスト審査員として迎えた審査を実施する予定である。ゲスト審査員の詳細については、後日改めて発表する。', en: 'In addition to review by the organizers, this project plans to hold a review with external composers as guest judges. Details of the guest judges will be announced at a later date.' },
        {
          ja: '選考は先着順ではなく、以下の要素を総合的に判断する。', en: 'Selection is not first come, first served. Tracks are judged as a whole on the following:',
          list: [
            { ja: '楽曲の完成度', en: 'Overall quality and finish' },
            { ja: '独創性・個性', en: 'Originality and character' },
            { ja: '世界観・ストーリー性', en: 'World and storytelling' },
            { ja: '音楽ゲーム楽曲としての魅力', en: 'Appeal as a rhythm-game track' },
            { ja: 'アルバム全体との親和性', en: 'Fit with the album as a whole' }
          ]
        },
        { ja: '最終審査では、主催者を含むすべての審査員が平等な立場で評価を行う。', en: 'In the final review, all judges, including the host, evaluate on an equal footing.' },
        { ja: '現時点では、10曲ずつの2作品、合計20曲程度の収録を予定している。ただし、応募状況や審査結果、制作の進行状況に応じて、収録曲数およびリリース形式が変更となる場合がある。', en: 'At this point, two releases of 10 tracks each (about 20 tracks in total) are planned. The number of tracks and the release format may change depending on the entries, the review results and the progress of production.' },
        { ja: '第1弾にはØVERCORE sound team所属メンバーの楽曲を比較的多く収録する予定である。チーム所属メンバーの収録枠と公募枠は別に設け、公募楽曲については公平な選考を行う。公募枠の採用曲数は、応募状況および審査結果に応じて決定する。', en: 'The first release is planned to feature a relatively large number of tracks by ØVERCORE sound team members. Slots for team members and slots for the open call are kept separate, and open-call tracks are selected fairly. The number of open-call selections is decided by the entries and the review.' },
        { ja: '採否は応募者に個別に通知する。採用楽曲については、審査員によるコメント・講評を提供する予定とする。なお、不採用楽曲については個別の審査講評を行わない。', en: 'Applicants will be notified individually of their selection results. Comments and feedback from the judges are planned to be provided for selected tracks only. Individual feedback will not be provided for tracks that are not selected.' }
      ]
    },
    {
      title: { ja: '応募楽曲・応募者情報の取り扱い', en: 'HANDLING OF ENTRIES & ENTRANT INFORMATION' },
      items: [
        { ja: '応募楽曲および審査に必要な情報は、本企画の選考を目的として、運営メンバーおよびゲスト審査員に共有する場合がある。', en: 'Entered tracks and the information needed for the review may be shared with the organizing members and the guest judges for the purpose of selection in this project.' },
        { ja: '未公開音源および応募者情報は適切に管理し、審査・企画運営以外の目的では使用しない。', en: 'Unreleased audio and entrant information are managed appropriately and are not used for any purpose other than the review and running this project.' }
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
      title: { ja: '制作費用・収益・採用特典', en: 'COSTS, REVENUE & BENEFITS' },
      items: [
        { ja: '本企画では、アルバムの制作、CD製造、デザイン、宣伝、頒布および配信等に必要となる運営費用を、原則として運営側が負担いたします。', en: 'The organizers will generally cover all operational expenses associated with the album, including production, CD manufacturing, design, promotion, distribution, and digital releases.' },
        { ja: '応募および楽曲の収録に際して、参加者にこれらの費用をご負担いただくことはございません。', en: 'Participants will not be required to contribute to these expenses as a condition of submitting or having their tracks included in the album.' },
        { ja: 'その代わり、本アルバムの物理販売、ダウンロード販売、ストリーミング配信等によって得られる収益は、すべて運営側に帰属するものとし、参加者への収益分配および楽曲採用に伴う報酬のお支払いはございません。', en: 'In return, all revenue generated directly from this album, including physical sales, digital downloads, and streaming, will be retained by the organizers. No revenue sharing or compensation for selected tracks will be provided to participating artists.' },
        { ja: 'なお、楽曲そのものの著作権および原盤権を運営側へ譲渡するものではありません。', en: 'Copyright and master recording rights will remain with their respective rights holders and will not be transferred to the organizers.' },
        { ja: '本アルバムとは別に、参加者自身が行う楽曲の公開・販売等によって得られる収益については、既存の公開条件および利用規約に従うものとし、運営側への分配は必要ありません。', en: 'Revenue generated through an artist’s independent release or sale of their track outside this album will not be subject to revenue sharing with the organizers, provided that such activities comply with the existing release conditions and terms.' },
        { ja: '採用者は採用者限定価格（1,000円）でCDを購入できる（購入は任意）。具体的な購入方法・送料は後日案内する。', en: 'Selected artists may buy the CD at the special price of ¥1,000 (optional). How to buy and shipping fees will be announced later.' }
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
      title: { ja: '頒布・その他', en: 'RELEASE & OTHER' },
      items: [
        { ja: 'M3への出展が実現しなかった場合も、オンラインでのリリースを予定する。その場合、リリース日および個人公開解禁日を改めて案内する。', en: 'If we cannot exhibit at M3, an online release is still planned; the release date and the date artists may publish their tracks will be announced again.' }
      ]
    }
  ],

  /* FAQ in groups. Keep answers in line with the terms. a: null = TBA. */
  faq: [
    {
      title: { ja: '応募について', en: 'ENTERING' },
      items: [
        { q: { ja: '誰でも応募できますか？（初心者・海外から）', en: 'Can anyone enter? (beginners, from abroad)' },
          a: { ja: 'プロ・アマ・国籍を問わず応募できます。ただし、採用にあたっては一定のクオリティを審査で判断します。応募には公式Discordサーバーへの参加が必要です。', en: 'Yes — pro or amateur, any nationality. Selection, however, is based on a level of quality judged in the review. Joining the official Discord server is required to enter.' } },
        { q: { ja: '未成年でも応募できますか？', en: 'Can minors enter?' },
          a: { ja: 'はい。ただし、募集要項と提出規約のすべてを確認したうえで、親権者などの法定代理人の同意を得てからご応募ください。特に、楽曲の利用許諾、アルバムの制作・販売・配信、制作費用と収益の取り扱い、報酬・収益分配がないこと、採用後の公開条件について確認をお願いします。必要に応じて、運営から同意の確認をお願いする場合があります。', en: 'Yes, but please review all the requirements and terms and get the consent of a parent or legal guardian before entering — especially regarding the licence for your track, the album’s production, sales and distribution, costs and revenue, the absence of payment or revenue share, and the conditions for publishing after selection. The organizers may ask to confirm this consent when necessary.' } },
        { q: { ja: 'ジャンルやBPM、ボーカル入りに制限はありますか？', en: 'Any limits on genre, BPM or vocals?' },
          a: { ja: 'ジャンル・BPMの指定はなく、ボーカル入りの楽曲も応募できます。音ゲー向けの楽曲を募集しています。', en: 'No genre or BPM restriction, and tracks with vocals are welcome. We are looking for tracks suited to rhythm games.' } },
        { q: { ja: '過去に作った曲や、他の公募に出した曲でも応募できますか？', en: 'Can I enter an older track, or one from another open call?' },
          a: { ja: '未公開の楽曲であれば、過去に制作したものも応募できます。フル尺が公開済み、販売・配信済み、または他の公募で現在審査中の楽曲は応募できません。', en: 'Older tracks are fine if unpublished. Tracks already published in full, sold or distributed, or under review in another open call cannot be entered.' } },
        { q: { ja: '応募した曲をSNSなどで公開してもいいですか？', en: 'Can I share my entered track on social media?' },
          a: { ja: '選考結果の通知までは、フル尺の一般公開・販売・配信、他の公募への二重応募はできません。制作途中の音源（WIP）の部分的な公開は可能です。', en: 'Until the result is sent, no public full-length release, sale, distribution or entry elsewhere. Partial WIP previews are fine.' } },
        { q: { ja: '複数曲や合作曲で応募できますか？', en: 'Can I enter several tracks, or a collaboration?' },
          a: { ja: '応募は1人1曲までです。合作曲は別名義として扱い、すべての制作者および必要な権利者の同意が必要です。', en: 'One track per person. A collaboration counts as a separate artist name and needs the agreement of all creators and rights holders.' } },
        { q: { ja: '何曲収録・採用されますか？', en: 'How many tracks will be included and selected?' },
          a: { ja: '現時点では、10曲ずつの2作品、合計20曲程度の収録を予定しています。第1弾にはØVERCORE sound team所属メンバーの楽曲を比較的多く収録する予定ですが、チーム所属メンバーの収録枠と公募枠は別に設け、公募楽曲は公平に選考します。公募枠の採用曲数は、応募状況と審査結果に応じて決定します。応募状況や審査結果、制作の進行状況に応じて、収録曲数およびリリース形式が変更となる場合があります。', en: 'At this point, we plan two releases of 10 tracks each, about 20 tracks in total. The first release is planned to feature a relatively large number of tracks by ØVERCORE sound team members, but team slots and open-call slots are separate, and open-call tracks are selected fairly. The number of open-call selections depends on the entries and the review. The number of tracks and the release format may change depending on the entries, the review results and the progress of production.' } },
        { q: { ja: '審査は誰が、どのように行いますか？', en: 'Who reviews the tracks, and how?' },
          a: { ja: '運営による審査に加え、外部コンポーザーをゲスト審査員として迎えた審査を実施する予定です（ゲスト審査員の詳細は後日改めて発表します）。選考は先着順ではなく、楽曲の完成度、独創性・個性、世界観・ストーリー性、音楽ゲーム楽曲としての魅力、アルバム全体との親和性を総合的に判断します。最終審査では、主催者を含むすべての審査員が平等な立場で評価を行います。採否は個別に通知します。採用楽曲については、審査員によるコメント・講評を提供する予定です。不採用楽曲については、個別の審査講評は行いません。', en: 'In addition to the organizers, external composers are planned to join as guest judges (details will be announced later). Selection is not first come, first served: we judge overall quality and finish, originality and character, world and storytelling, appeal as a rhythm-game track, and fit with the album as a whole. In the final review, all judges, including the host, evaluate on an equal footing. Results are sent individually. Comments and feedback from the judges are planned for selected tracks only; individual feedback will not be provided for tracks that are not selected.' } },
        { q: { ja: '応募した楽曲や情報は誰に共有されますか？', en: 'Who will my track and information be shared with?' },
          a: { ja: '応募楽曲および審査に必要な情報は、選考のために運営メンバーおよびゲスト審査員に共有する場合があります。未公開音源および応募者情報は適切に管理し、審査・企画運営以外の目的では使用しません。', en: 'Your track and the information needed for the review may be shared with the organizing members and the guest judges for selection. Unreleased audio and entrant information are managed appropriately and are not used for anything other than the review and running this project.' } },
        { q: { ja: '楽曲の提出先はどこですか？', en: 'Where do I submit my track?' },
          a: { ja: '公式Discordサーバー内で公開している応募フォームから提出していただきます。応募フォームはサーバー内でのみ公開しており、このWebサイトには掲載していません。まずはDiscordサーバーにご参加ください。', en: 'Through the entry form available within the official Discord server. The form is published only inside the server, not on this website — please join the Discord server first.' } },
        { q: { ja: 'Discordに参加しないと応募できませんか？', en: 'Do I have to join Discord to enter?' },
          a: { ja: 'はい。応募後のご連絡、審査結果の通知、採用楽曲の調整や各種確認をDiscordで行うため、公式Discordサーバーへの参加が必須です。審査結果の通知まではサーバーに参加したままにしてください。採用された方は、企画終了および必要な手続きが完了するまで退出しないようお願いします。', en: 'Yes. Communication after entering, selection results, track adjustments and other confirmations happen on Discord, so joining the official server is required. Please stay in the server until the results are announced; selected artists should stay until the project and all necessary procedures are complete.' } }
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
          a: { ja: '採用曲は、アルバムの初回正式リリース日の1週間後から公開・販売・配信できます（予定どおりM3で頒布した場合は2027年5月2日）。ご自身で公開・販売して得た収益を運営へ分配する必要はありません。不採用の曲は自由に公開・利用できます。', en: 'Selected tracks: from one week after the album’s first official release (2 May 2027 if released at M3 as planned); revenue from your own release or sale is not shared with the organizers. Tracks not selected: freely, straight away.' } },
        { q: { ja: '費用の負担や採用報酬はありますか？', en: 'Do I pay anything? Is there a reward?' },
          a: { ja: 'アルバムの制作、CD製造、デザイン、宣伝、頒布、配信などの費用は原則として運営側が負担し、参加者の費用負担はありません。その代わり、アルバムの収益はすべて運営側に帰属し、金銭報酬・収益分配はありません。採用者は限定価格1,000円でCDを購入できます（購入は任意です）。', en: 'The organizers generally cover production, CD manufacturing, design, promotion, distribution and release costs, so participants pay nothing. In return, all album revenue is retained by the organizers and there is no payment or revenue share. Selected artists can buy the CD for ¥1,000 (optional).' } },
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
