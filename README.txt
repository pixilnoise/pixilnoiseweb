PIXILNOISE PERSONAL SITE v32
=============================

Based on the user's uploaded v31 files.

Applied:
1. CONTACT mail destination changed to pixilnoise2000@gmail.com.
2. Direct in-site form submission remains on hold; SEND still opens the mail app.
3. Added a bilingual LICENSE scope notice:
   - Primarily applies to commissioned works.
   - Public works explicitly marked free/use-permitted follow their individual terms instead.
4. RELEASE placeholders and STORE are otherwise preserved.
5. OGP remains on hold until the public URL is finalized.
6. Added alt text to major site images.
7. Added a real experimental RELEASE entry for:
   - 欠色レコード
   - BPM 224
   - 2026/08/21
   - pixilnoise feat. 初音ミク
   - MELODIC / VOCAL / POP
   - Artwork: assets/releases/kesshoku_record.jpg
   - Link: https://youtu.be/y5rzn70TR84
   The HOME latest card, HOME release card, and RELEASE archive card open YouTube.
8. Added a dedicated mobile MENU overlay for screens <= 900px.
   - Full navigation
   - Social links
   - ESC / CLOSE support
   - Responsive one/two-column navigation layout


PIXILNOISE PERSONAL SITE v33 UI FRAME FIX
========================================
- Based directly on the latest user-uploaded v32 source files.
- The jacket JPEG itself is unchanged.
- Added a dedicated web UI frame around the real jacket image on HOME and RELEASE.
- Frame includes a thin double line, corner brackets, ARTWORK // 01 HUD label, and restrained dark backing.
- HOME LATEST RELEASE uses a simplified version of the same frame.
- Existing YouTube links, mobile menu, LICENSE notice, CONTACT address, RELEASE filters and STORE are preserved.


PIXILNOISE PERSONAL SITE v35 GENRE FIX
======================================
- Multi-page version preserved.
- Updated 欠色レコード genre display beside the release date:
  VOCAL MELODIC POP
- Applied on HOME and RELEASE pages.


PIXILNOISE PERSONAL SITE v36 OFFICIAL URL
=========================================
- Updated LICENSE credit template official site URL to:
  https://pixilnoise.github.io/pixilnoiseweb/index.html
- Updated the note below the credit template to match the current public URL.


PIXILNOISE PERSONAL SITE v37 RELEASE SORT
=========================================
Added RELEASE sorting controls:
- BPM ascending / descending
- Release date newest / oldest
- Track length longest / shortest

Notes:
- Genre filtering remains available and works together with sorting.
- COMING SOON placeholders always stay after actual releases.
- Sort metadata is stored on each release card:
  data-bpm="224"
  data-date="2026-08-21"
  data-duration="seconds"
- 欠色レコード has BPM/date set. Track duration is intentionally left blank
  until an exact duration value is supplied, so no incorrect time is published.


PIXILNOISE PERSONAL SITE v38 RELEASE DATA
========================================
Added:
- DUBSTOP
  BPM 229
  2026/08/27
  SPEED DUBSTEP / RHYTHM GAME / HARDCORE
  LENGTH 2:00
  YouTube: https://youtu.be/JBkb0LcE-eU
  Artwork: assets/releases/dubstop.jpg
- 欠色レコード length set to 2:52.

UI changes:
- Release date and genre are now shown on separate lines.
- Track length is shown as its own metadata row.
- Genre filter buttons, sort controls, and release metadata text are larger for readability.
- HOME latest release is synced to DUBSTOP.
- HOME latest works now shows DUBSTOP and 欠色レコード.


PIXILNOISE PERSONAL SITE v39 RELEASE FIX
========================================
Fixes:
- BPM ↑ now sorts from high BPM to low BPM.
- BPM ↓ now sorts from low BPM to high BPM.
- Unreleased/COMING SOON cards now use the same metadata row structure and card height as released works.
- Added subtle intermittent noise/glitch effects to unreleased cards only.
- Reduced-motion users do not receive the noise animation.


PIXILNOISE PERSONAL SITE v40 NOISE BOOST
========================================
- Increased COMING SOON glitch/noise frequency.
- Increased scanline/noise intensity.
- Added more frequent horizontal glitch flashes.
- Added stronger text flicker and occasional artwork jitter.
- Reduced-motion preference still disables these animations.


PIXILNOISE PERSONAL SITE v41 SMOOTH SORT
========================================
- RELEASE cards now use FLIP-style movement when sorting.
- Cards slide smoothly from the old grid position to the new one instead of jumping instantly.
- Motion uses a soft cubic-bezier easing and ~560ms duration.
- Initial page load does not animate the default order.
- prefers-reduced-motion disables the movement animation.


PIXILNOISE PERSONAL SITE v42 RELEASE BATCH
==========================================
Added to RELEASE:
- Parasite World D
- Dyxviaphobia [half tempo remix]
- Fragments of Salvation -2026 remix
- Undertale - Battle Against A True Hero
- 星骸創世アルカディア

All entries include BPM, date, genre, length, artwork, destination link,
and sorting metadata.

Release-type icon badges:
- ALBUM
- REMIX
- COLLAB

Applied badges:
- Dyxviaphobia [half tempo remix] -> REMIX
- Fragments of Salvation -2026 remix -> REMIX
- Undertale - Battle Against A True Hero -> COLLAB + REMIX
- 星骸創世アルカディア -> ALBUM

HOME latest works now shows the four newest released works.


PIXILNOISE PERSONAL SITE v43 FILTER FIX
=======================================
- Added ALBUM and COLLAB to RELEASE category filters.
- 星骸創世アルカディア -> ALBUM filter.
- Undertale - Battle Against A True Hero -> COLLAB filter.
- Category filtering now performs a quick grid fade-out, updates the card layout
  while hidden, then quickly fades the settled grid back in.
- Existing smooth FLIP animation for sort controls is preserved.


PIXILNOISE PERSONAL SITE v44 AUTHOR FIX
========================================
- Updated Undertale - Battle Against A True Hero artist credit to:
  pixilnoise x NekoZe / KyphoXis


PIXILNOISE PERSONAL SITE v45 OGP / FAVICON
==========================================
- Added OGP image: assets/branding/ogp.jpg (1200 x 630)
- Added favicon: assets/branding/favicon.png (300 x 300)
- Added Open Graph metadata to all main pages.
- Added X/Twitter large-card metadata to all main pages.
- Added favicon + Apple touch icon metadata.
- Public base URL:
  https://pixilnoise.github.io/pixilnoiseweb/
- OGP image URL:
  https://pixilnoise.github.io/pixilnoiseweb/assets/branding/ogp.jpg


PIXILNOISE PERSONAL SITE v46 FORMSPREE CONTACT
==============================================
- CONTACT now submits directly from the website through Formspree.
- Form endpoint: https://formspree.io/f/mbgjrbre
- Mail application is no longer opened for normal submissions.
- Added in-page SENDING, success, and error states.
- Added MESSAGE SENT confirmation panel and NEW MESSAGE reset button.
- Existing REQUEST -> CONTACT subject-template links remain supported.
- Added a hidden honeypot field for basic bot filtering.
- OGP / favicon and all existing site features are preserved.


PIXILNOISE PERSONAL SITE v47 CONTACT VALIDATION
================================================
- Added custom required-field validation for name, email, subject, and message.
- Added email-format validation.
- Validation and send errors are shown in Japanese + English.
- Added a persistent 30-second resend cooldown after successful submission.
- Submit button displays a countdown and remains disabled during cooldown.
- After the first successful message, the success panel recommends sending a
  second or later message directly from the user's own email account.
- Added direct mail link to pixilnoise2000@gmail.com in the success panel.
- Existing Formspree endpoint, OGP, favicon, REQUEST subject preset, and site UI are preserved.


PIXILNOISE PERSONAL SITE v48 MOBILE RELEASE FIX
===============================================
- Fixed RELEASE archive remaining blurred while scrolling on smartphone layouts.
- RELEASE archive blur effects are disabled at <=700px.
- RELEASE archive controls/cards are immediately revealed on mobile as a browser safety measure.
- Added a fail-safe that clears the temporary filter fade state after 420ms.
- Desktop animations are unchanged.
- Existing CONTACT/Formspree, cooldown, OGP, favicon and release features are preserved.


PIXILNOISE PERSONAL SITE v49 COLLAB LINKS
=========================================
- Added NekoZe / KyphoXis collaborator links to the Undertale remix card.
- YouTube: https://www.youtube.com/@KyphoX1s
- X: https://x.com/_4vvay
- Added clearly labeled YT and X icon buttons.
- Added the same collaborator-link UI on HOME and RELEASE.
- Main card click still opens the original Undertale remix video.
- Existing v48 mobile RELEASE blur fix, Formspree CONTACT, OGP and favicon are preserved.


PIXILNOISE PERSONAL SITE v50 RELEASE BATCH
==========================================
Added 5 releases:
- 朝の光の中で (音ゲー Ver.) 【pixilnoise's remix】 MONTAGEM HIKARI
- 果ての始発物語
- Evolve World C
- BITFLOWER
- 平凡なクリスマス

Release categories:
- MONTAGEM HIKARI: hard / vocal / pop / remix (melodic intentionally excluded)
- 果ての始発物語: hard only (melodic intentionally excluded)
- Evolve World C: hard / melodic
- BITFLOWER: hard / melodic
- 平凡なクリスマス: pop / melodic

Other changes:
- Added REMIX badge to MONTAGEM HIKARI.
- Added new COMMISSION badge type and applied it to 平凡なクリスマス.
- BITFLOWER uses a dedicated ARTWORK PENDING card until its jacket is supplied.
- Supplied artwork files were mapped in order to releases 1, 2, 3, and 5.
- Existing v49 collaborator links, v48 mobile blur fix, CONTACT/Formspree, OGP and favicon are preserved.


PIXILNOISE PERSONAL SITE v51 ACHIEVEMENT FIX
============================================
- v50 remains the content baseline.
- Added "平凡なクリスマス" to HOME > ACHIEVEMENT LOG > 楽曲制作.
- Achievement text: selected as the theme song for a university Christmas event.
- Added a direct YouTube link from the achievement detail.
- University name is intentionally not specified.
- All v50 release cards and existing site features are preserved.


PIXILNOISE PERSONAL SITE v52 ASSET ORGANIZATION
===============================================
v51 content/design/functionality preserved. Asset paths only were reorganized.

Folder structure:
- assets/branding/
  - assets_logo.png
  - assets_icon.png
  - favicon.png
  - ogp.jpg
- assets/releases/
  - all release artwork files

All HTML references, favicon references, and absolute OGP image URLs were updated
to the new folder paths. No page design, text, animations, filters, sorting,
Formspree behavior, release data, or other site functionality was intentionally changed.


PIXILNOISE PERSONAL SITE v53 RELEASE ADD
========================================
Added RELEASE cards:
- 氷壁の古城 【from 2025秋M3】
  BPM 215 / 2025-10-26 / 3:13
  ARTCORE / RHYTHM GAME / PIANO DRUM & BASS / SCHRANZ
  pixilnoise x 3Kado_ x Haonawo / COLLAB
- FINEABLE GRDCANTAGE
  BPM 292 / 2025-10-26 / 2:51
  SPEEDCORE / HARDCORE / GABBER
- ALLENDER
  BPM 270 / 2026-04-23 / 2:35
  HARDCORE / SPEEDCORE / ARTCORE / FRENCHCORE / CHIPTUNE / DUBSTEP / KAWAII FUTURE BASS / ???
  pixilnoise x UNEYSIA / COLLAB
  Filter categories include MELODIC and EXPERIMENTAL as requested.
  Uses ARTWORK PENDING until a jacket is supplied.

Added jacket files under assets/releases/:
- hyohaku_no_kojo.jpg
- fineable_grdcantage.jpg

All v52 folder organization, CONTACT/Formspree, filters, sorting, OGP, favicon, mobile fixes, and existing release data are preserved.


PIXILNOISE PERSONAL SITE v54 RELEASE FLOAT
==========================================
- v53 is the content baseline.
- Added subtle idle floating motion to real song cards on the RELEASE page.
- Each card uses slightly different phase/duration so the grid does not move in sync.
- Desktop movement: up to 4px.
- Mobile movement: up to 2px.
- COMING SOON placeholders are excluded.
- Existing hover lift, sort FLIP animation, filters, mobile blur fix, and all other site functions are preserved.
- Reduced-motion preference disables the floating animation.


PIXILNOISE PERSONAL SITE v55 RANDOM SELECT
===========================================
- v54 is the baseline.
- Added a highlighted RANDOM SELECT / TRACK LOTTERY button on RELEASE.
- Random selection draws from every real RELEASE card, regardless of the active filter.
- Added a fullscreen rhythm-game boss-style reveal sequence:
  database scan -> rapid title roulette -> signal lock -> impact flash -> selected track reveal.
- Final reveal shows jacket (or ARTWORK PENDING), title, artist, BPM, length, date and genre.
- Added OPEN TRACK, RETRY / REROLL and CLOSE actions.
- Escape closes the overlay.
- The same track is avoided on consecutive rerolls when multiple tracks exist.
- No new image assets or external libraries were added.
- Reduced-motion accessibility preference skips/limits the animated reveal.
- Existing v54 card floating, sorting, filtering, mobile blur fix, Formspree, OGP and favicon are preserved.


PIXILNOISE PERSONAL SITE v56 RANDOM SELECT FIX
==============================================
- Fixed the fullscreen RANDOM SELECT overlay rendering incorrectly.
- Root cause avoided by moving the fixed modal outside <main>, which has page-load child animations.
- Simplified the boss reveal layout for greater browser stability.
- Removed the heavy perspective reticle and layout-shake behavior.
- Kept the core sequence: scan -> title roulette -> lock -> short flash -> track reveal.
- RANDOM SELECT button/panel is now more subdued and closer to the site's normal UI.
- v55 random selection logic, OPEN TRACK, REROLL, CLOSE, and all v54/v53 features are preserved.


PIXILNOISE PERSONAL SITE v57 CURSOR COMPOSITING FIX
===================================================
- Fixed RANDOM SELECT becoming invisible while the mouse cursor is inside the site.
- Cause: Chromium/Windows GPU compositing conflict between the global cursor glow
  (mix-blend-mode), continuously moving cursor-reactive stars, and the fullscreen
  fixed RANDOM SELECT layer.
- While RANDOM SELECT is open, the global cursor glow/noise/stars are temporarily
  hidden/frozen. They return immediately after closing the modal.
- RANDOM SELECT now gets an isolated paint context.
- Simplified the fullscreen effect slightly by removing animated scanline/noise
  layers and blur-based handoff, while preserving:
  title roulette -> target lock -> brief flash -> selected track result.
- v56 subdued RANDOM SELECT button and all existing site features are preserved.


PIXILNOISE PERSONAL SITE v58 RANDOM SELECT CLASS FIX
====================================================
- Exact bug identified and fixed.
- `random-boss-open` had accidentally been used for BOTH:
  (1) the BODY modal-open state, and
  (2) the OPEN TRACK button.
- Because `.random-boss-open:hover` is a button hover rule, BODY also received
  a transform whenever the mouse pointer was anywhere inside the website.
- That transform changed fixed-position/compositing behavior and caused the
  RANDOM SELECT overlay to disappear while the cursor was inside the page.
- BODY state was renamed to `random-boss-active`.
- `.random-boss-open` is now reserved only for the OPEN TRACK button.
- Existing v57 stability safeguards and all previous site features are preserved.


PIXILNOISE PERSONAL SITE v59 GLASS BREAK
========================================
- v58 is the stability baseline.
- Added a glass-shatter style impact to RANDOM SELECT's final reveal.
- The effect is generated dynamically with CSS polygon shards; no image assets are used.
- Sequence remains:
  title roulette -> target lock -> glass impact/shatter -> selected track reveal.
- 22 lightweight shards break outward from the center with randomized timing/direction.
- Added a brief central crack/impact ring and crack echo across the modal.
- The glass layer never receives pointer input and avoids mix-blend-mode/backdrop-filter.
- v58's BODY/button class-collision fix is preserved.
- Reduced-motion mode disables the glass animation.


PIXILNOISE PERSONAL SITE v60 LOCAL GLASS
========================================
- v59 is the baseline.
- Glass-break visuals are now scoped only to the RANDOM SELECT stage/panel.
- The glass layer was moved inside `.random-boss-stage`.
- The previous fullscreen flash was disabled.
- Crack echo and fragments no longer cover the whole page.
- v58 cursor/class-collision fix and all existing RANDOM SELECT behavior are preserved.


PIXILNOISE PERSONAL SITE v61 UNDERTALE COLLAB RELEASES
======================================================
Added:
- Undertale - MEGALOVANIA .2026 Remix
  - BPM 240 / 2026-05-09 / 3:47
  - ARTCORE / HARD ROCK / METAL / HARDCORE
  - pixilnoise x NekoZe / KyphoXis
  - COLLAB + REMIX badges
  - NekoZe / KyphoXis YouTube/X link buttons
- Under of Styx
  - BPM 160–235 / 2026-04-07 / 3:57
  - HARDCORE / UNDERTALE STYLE / DRUM AND BASS / MELODIC
  - pixilnoise x NekoZe / KyphoXis
  - COLLAB badge
  - NekoZe / KyphoXis YouTube/X link buttons

Collaborator links:
- YouTube: https://www.youtube.com/@KyphoX1s
- X: https://x.com/_4vvay

Added assets:
- assets/releases/undertale_megalovania_2026_remix.png
- assets/releases/under_of_styx.png

All v60 RANDOM SELECT glass behavior, filters, sort, floating cards, Formspree,
OGP, favicon, and previous releases are preserved.


PIXILNOISE PERSONAL SITE v62 RANDOM SHAKE
========================================
- v61 is the content baseline.
- Restored a subtle version of the pre-lightweight RANDOM SELECT vibration.
- During roulette/scanning, the RANDOM SELECT shell now has a very small micro-shake.
- TARGET LOCK / glass-break timing gets a short stronger jolt.
- The selected result settles gently after the glass effect.
- Uses CSS `translate` rather than `transform`, preserving the stable fullscreen/compositing fixes.
- v60 localized glass-break effect is unchanged.
- v58 cursor/body class-collision fix remains intact.
- Mobile uses reduced shake strength; reduced-motion disables it entirely.


PIXILNOISE PERSONAL SITE v63 THEME TOGGLE
=========================================
- v62 is the baseline / latest content version.
- Removed the upper-right ONLINE indicator from every page header.
- Added DARK / LIGHT mode toggle in the same header area.
- DARK mode preserves the existing v62 colors.
- LIGHT mode uses a chic blue-gray / graphite palette rather than pure white.
- Theme choice persists across pages via localStorage.
- Added an early head initializer to prevent a dark flash when navigating in LIGHT mode.
- Added a strong glitch-style theme switch transition with scanlines / sliced bands / flicker.
- Mobile header gets a compact theme switch beside MENU.
- RANDOM SELECT boss overlay remains intentionally dark/cinematic in both themes.
- Existing v62 RANDOM SELECT shake, localized glass break, release cards, sorting/filtering,
  Formspree, OGP, favicon and all previous content are preserved.


PIXILNOISE PERSONAL SITE v64 READABILITY / STARS
================================================
- v63 is the baseline.
- Increased background star density slightly in both DARK and LIGHT modes.
  Previous range: 45–85 stars. New range: 55–105 stars, responsive to viewport width.
- Improved LIGHT mode contrast by deepening secondary/muted gray text across HOME,
  RELEASE, REQUEST, LICENSE, CONTACT, ABOUT, EVENT, mobile navigation and header UI.
- LIGHT mode remains a chic gray/graphite palette rather than pure white.
- DARK mode colors and all v63/v62 functionality are otherwise preserved.


PIXILNOISE PERSONAL SITE v65 LIGHT CONTRAST / DARK DEFAULT
=========================================================
- v64 is the baseline.
- LIGHT mode readability strengthened substantially, especially:
  LICENSE/legal text, RELEASE metadata, request/contact explanatory copy,
  page intro text, navigation labels and other muted gray text.
- Dense legal/release panels are slightly brighter gray while text is darker.
- LIGHT mode remains a chic gray/graphite theme, not a pure-white theme.
- Default theme is DARK.
- Theme storage key moved to `pixilnoise-theme-v2`, so this version starts in
  DARK once even if an older version had LIGHT saved. After the user toggles,
  the new preference persists normally across pages.
- v64 star density and all v62/v63 functionality are preserved.


PIXILNOISE PERSONAL SITE v65 BACK BUTTON FIX
============================================
- v65 remains the baseline/latest version.
- Fixed Chrome Back / Forward navigation occasionally restoring a fully dark page.
- Cause: Chrome's BFCache can restore the previous page while `body.is-leaving`
  is still active, leaving the fullscreen `.page-transition` overlay visible.
- Added a `pageshow` reset on every page.
- On history restoration, `is-leaving` is removed and the transition overlay is
  forced transparent immediately, then returned to its normal CSS behavior.
- Normal internal-page fade-out transitions remain unchanged.
- All v65 DARK/LIGHT, RELEASE, RANDOM SELECT, Formspree, OGP, favicon and other
  functionality are preserved.


PIXILNOISE PERSONAL SITE v65 GDG RELEASE / ACHIEVEMENT
=====================================================
- Base: v65 Back Button Fix.
- Added RELEASE: Google future bass
  BPM 160 / LENGTH 0:50 / 2026/XX/XX
  KAWAII FUTURE BASS / POP
  COMMISSION badge
  YouTube: https://youtu.be/64CTIaOr88k
- Added supplied jacket artwork as assets/releases/google_future_bass.png
- Added HOME achievement:
  Google Developer Groups 関連イベント
  イベントオープニング楽曲 制作
  Opening theme music production for a Google Developer Groups event.
- The achievement also links to the supplied YouTube URL.
- Exact event date was not provided; display stays 2026/XX/XX and data-date is blank.
- Previous v65 Back/Forward fix is preserved.


PIXILNOISE PERSONAL SITE v66 WORKS PAGE
=======================================
- Base: v65 GDG release + Chrome Back/Forward fix.
- Added WORKS / 実績 page: works.html.
- Navigation order: EVENT → WORKS → 依頼.
- HOME remains unchanged and keeps the current two representative achievements.
- WORKS cards use a 1:1 artwork on the left and project details on the right.
- Added:
  1. Google Developer Groups 関連イベント — Event opening music production
  2. 平凡なクリスマス — University Christmas event theme song
- Both cards link to their YouTube project pages.
- DARK/LIGHT, RELEASE, RANDOM SELECT, stars, Formspree, OGP/favicon,
  and Chrome Back/Forward fix are preserved.


PIXILNOISE PERSONAL SITE v67 WORKS READABILITY
==============================================
- Base: v66 WORKS page.
- Increased the small secondary text on WORKS:
  meta tags, English descriptions, category tags, project-link labels,
  artwork work-code labels and section helper copy.
- Slightly increased muted-text contrast in both DARK and LIGHT modes.
- Mobile uses separately increased sizes so the cards remain compact.
- Layout and all previous functionality are preserved.


PIXILNOISE PERSONAL SITE v68 WORKS TWO-COLUMN TEST
==================================================
- Base: v67 WORKS readability version.
- WORKS is split horizontally on desktop:
  LEFT  = GENERAL WORKS
  RIGHT = RHYTHM GAME WORKS
- Existing GDG and 平凡なクリスマス achievements are kept under GENERAL WORKS.
- No rhythm-game achievements were invented; the right column currently shows
  a designed archive placeholder until actual adoption records are added.
- At <=1080px the two categories stack vertically for readability.
- HOME representative achievements are unchanged.
- All prior theme, navigation, RELEASE, RANDOM SELECT and Chrome back-button fixes are preserved.


PIXILNOISE PERSONAL SITE v69 WORKS WIDE
=======================================
- Base: v68 horizontal two-column WORKS test.
- Expanded WORKS desktop content width from 1180px to a maximum of 1480px.
- Increased the gap and visual scale of GENERAL / RHYTHM GAME columns.
- Enlarged compact WORKS card artwork from 174px to 196px on wide desktop.
- Increased title, meta tags, Japanese/English copy, category tags and project-link text.
- RHYTHM GAME archive placeholder was enlarged to balance the GENERAL column.
- Two-column layout now remains active down to 980px; below that it stacks vertically.
- Mobile remains responsive and readable.
- All previous content and functionality are preserved.


PIXILNOISE PERSONAL SITE v70 RHYTHM GAME WORK
==============================================
- Base: v69 wide two-column WORKS layout.
- Added first RHYTHM GAME WORK:
  raythm 第1回楽曲公募
  SpaceSignal
  楽曲公募 採用
  Selected for the 1st raythm Music Contest.
  COMING SOON
- Uses the supplied green icon as temporary square artwork:
  assets/releases/spacesignal_placeholder.png
- No external link was added because the track is not public yet.
- RHYTHM GAME WORKS count now shows 01 PROJECT.
- Existing GENERAL WORKS and all previous site functionality are preserved.


PIXILNOISE PERSONAL SITE v71 ARCANEST RELEASE
==============================================
- Base: v70 RHYTHM GAME WORK.
- Added RELEASE:
  ARCANEST 【from 星骸創世アルカディア ep】
  YouTube: https://youtu.be/ynapG89bZLQ
  BPM 190
  2026/07/20
  ARTCORE / HI-TECH / HARD RENAISSANCE / MELODIC
  LENGTH 3:16
  ALBUM badge/category
- ARCANEST reuses the 星骸創世アルカディア EP artwork:
  assets/releases/arcadia_ep.png
- Updated the existing 星骸創世アルカディア title to:
  星骸創世アルカディア 【from 星骸創世アルカディア ep】
- Existing EP SoundCloud URL remains:
  https://on.soundcloud.com/74Iy4SH6qjo4Yr2tUO
- All v70 WORKS/RHYTHM GAME achievements and previous site features are preserved.


PIXILNOISE PERSONAL SITE v71 WORKS REVEAL FIX
==============================================
- Base: v71 ARCANEST release version.
- Fixed WORKS cards appearing abruptly when entering the viewport.
- Cause: WORKS card-specific transition CSS was overriding the shared
  reveal-on-scroll opacity / transform / blur transition.
- Restored the same smooth reveal timing/easing used by the REQUEST page.
- Added a small stagger between WORKS cards for a softer sequence.
- Hover motion, two-column WORKS layout, SpaceSignal, ARCANEST and all
  previous functionality are preserved.


PIXILNOISE PERSONAL SITE v72 SHATTERED WORLD
=============================================
- Base: v71 WORKS reveal fix.
- Added new release:
  崩壊した世界で (Shattered World Ξ)
  YouTube: https://youtu.be/QFfQT0P9VlU?list=RDQFfQT0P9VlU
  BPM 265
  2026/09/02
  ARTCORE / HI SPEED DUBSTEP / SPEEDCORE / MELODIC / VOCALOID
  LENGTH 3:21
- Categories: HARD / MELODIC / VOCAL.
- Added supplied artwork:
  assets/releases/shattered_world_e.jpg
- Updated HOME LATEST RELEASE to Shattered World Ξ.
- Updated HOME latest works to keep the newest four releases.
- Existing ARCANEST, SpaceSignal WORKS, WORKS reveal fix, DARK/LIGHT,
  RANDOM SELECT and Chrome Back/Forward fix are preserved.


PIXILNOISE PERSONAL SITE v73 JA / EN LANGUAGE SWITCH
=====================================================
- Base: v72 SHATTERED WORLD.
- Added a JA / EN site-language switch beside the existing DARK / LIGHT control.
- Language choice persists across pages with localStorage key:
  pixilnoise-language-v1
- Added shared controller:
  assets/js/lang.js
- Japanese UI/body copy on HOME, RELEASE, STORE, EVENT, WORKS, REQUEST,
  LICENSE, CONTACT and ABOUT switches to English.
- Proper release/song titles are intentionally kept in their official/original form.
- CONTACT validation/send-status messages now follow the selected language.
- Existing bilingual helper lines are de-duplicated in English mode where needed.
- DARK / LIGHT remains independent and keeps storage key pixilnoise-theme-v2.
- RANDOM SELECT class split is preserved:
  body state = random-boss-active
  OPEN TRACK button = random-boss-open
- Chrome Back/Forward BFCache pageshow fix is preserved on every page.
- WORKS smooth opacity/translate/blur reveal behavior is preserved.


[v74 Kinetic MV design]
Base: v73 JA/EN switch. Original pages, links and functional scripts preserved.
Added: assets/css/motion.css and assets/js/motion.js.
HOME: silent artwork crossfades, animated perspective frames and pointer parallax.
All pages: heading motion, card hover and navigation accents.
Supports light/dark, responsive layout and reduced-motion preferences.
Upload the entire extracted contents together, keeping the assets directory.
No build step or additional dependency required. Open index.html to preview.
Validation: original HTML content/scripts compared; local references and JS syntax checked.
Browser visual/interaction testing has not been performed.


[v75 Interactive 3D MV]
Replaces v74 HOME background with a real-time WebGL 3D scene.
Solid octagonal gates, floating faceted core and orbiting fragments.
Scroll: camera roll, gate twist, fragment expansion. Mouse: camera parallax and core orientation.
The scene continues behind HOME sections. Other routes retain v74 design.
No audio playback, external CDN, dependencies or build step.
Mobile resolution capped; hidden-tab rendering paused; reduced motion renders a static frame.
If WebGL is unavailable, the release artwork is used as a static fallback.
Validation: GLES2 shader compile/link and dark/light rendered frames checked.
Original HTML, language/theme scripts and base CSS unchanged from v74.
Full browser layout/interaction testing has not been performed.

PIXILNOISE PERSONAL SITE v76 JCORE RELEASE
============================================
- Base: v75 Interactive 3D MV.
- Added new release:
  Jcoreってこう作ればいいのか
  YouTube: https://youtu.be/b2RIRwc6P-I
  BPM 170
  2026/09/16
  J-CORE / POP / MELODIC / HI-TECH / FUTURE BASS
  LENGTH 2:31
- Categories: HARD / MELODIC / POP.
- Added supplied artwork:
  assets/releases/jcore_tte_kou_tsukureba_iinoka.png
- Updated HOME LATEST RELEASE to the new track.
- Updated HOME latest works to keep the newest four releases.
- v75 WebGL 3D MV, JA/EN, DARK/LIGHT, RANDOM SELECT and existing releases are preserved.


PIXILNOISE PERSONAL SITE v77 CATACLYSM WORLD A RELEASE
=====================================================
- Base: v76 JCORE RELEASE (including v75 Interactive 3D MV).
- Added "cataclysm world A" to RELEASE, dated 2026/06/15:
  YouTube: https://youtu.be/u3YC9muJP30
  BPM 248 / LENGTH 2:11 / MELODIC / RHYTHM GAME.
- Categories: HARD (rhythm game) / MELODIC. All filters, sortable metadata
  and random track selection include this new release automatically.
- No jacket image was supplied in this update; the official YouTube thumbnail
  is loaded from i.ytimg.com when online. If offline/unavailable, a labeled,
  local CSS fallback appears. To use the finished artwork, replace the image
  URL in release.html with an asset placed in assets/releases/.
- HOME LATEST RELEASE and its latest four cards stay unchanged because
  the new entry's stated release date is 2026/06/15, earlier than their dates.
- The existing site structure and other artwork/assets are unchanged.


PIXILNOISE PERSONAL SITE v79 LIGHTWEIGHT
========================================
- Base: v78 worlds update. Content, links, release data and page design unchanged.

HOME 3D background (assets/js/motion.js)
- Same scene, same look. The shader now gets its per-frame values (rotations,
  orbit positions, camera) from JavaScript instead of recomputing them for every
  pixel and every ray step; the octagon gates use a fold instead of atan/cos; the
  core + 6 shards are skipped via a bounding sphere when a ray is far from them;
  normals use 4 samples instead of 6. Pixel-for-pixel comparison against v78:
  average difference ~0.1/255.
- Render size is capped by a pixel budget and steps down automatically if
  frames keep arriving late (slow GPUs / phones).
- After scrolling past the hero, the scene drops to ~20fps at half the pixels
  (it is behind translucent sections there).
- WebGL starts after the page has loaded, then fades in, so text, logo and
  artwork appear first.
- Software-renderer benchmark: ~5x less work per frame in the hero,
  ~11x less work per second below the hero.

Whole site
- Background stars: one <canvas> instead of ~100 <span> elements moved with
  left/top every frame (which forced a layout pass per frame). Shared file:
  assets/js/background.js. The old inline star code was removed from every page.
  HOME no longer animates stars (they were hidden under the 3D stage anyway).
- Cursor glow moves with transform only and stops updating once it settles.
- Removed backdrop-filter blur from the header, the HOME latest-release card and
  the small labels on jacket art (their backgrounds are already 84-95% opaque).
- Artwork converted to WebP, max 800px (shown at <= ~360 CSS px):
  assets/releases 38MB -> 1.5MB. Logo PNG -> lossless WebP (186KB -> 68KB).
  RELEASE page first load: ~37.5MB -> ~1.4MB. HOME: ~4.5MB -> ~0.55MB.
- Images below the first screen use loading="lazy" decoding="async".
- HOME clock reuses its date formatters and skips work in hidden tabs.
- ogp.jpg / favicon.png are unchanged (external services expect them).

Upload note
- The old .png/.jpg files in assets/releases/ and assets/branding/assets_logo.png
  are no longer referenced. Delete them from the GitHub repository to keep it small
  (keep favicon.png, assets_icon.png and ogp.jpg).
- When adding new jackets, a WebP around 800x800 keeps pages light.


PIXILNOISE PERSONAL SITE v80 RELEASE BATCH + AUTO TAGS
======================================================
- Base: v79 LIGHTWEIGHT.
Added releases (newest first):
- cosmoxerex 【from 2026春M3】 BPM 190 / 2026/11/18 / 2:35 / NEUROBASS / RHYTHM GAME / CHAOS
- Anemone Mirage 【第5回プロセカULTIMATE応募楽曲】 pixilnoise feat. Miku Hatsune
  BPM 262–305 (sorted as 305) / 2026/10/30 / 2:02 / VOCALOID / RHYTHM GAME / HARDCORE
- Magical Overdrive 【from 2026春M3】 BPM 190 / 2026/10/28 / 1:57 / HAPPY HARDCORE / RHYTHM GAME / J-CORE
- Skyline Overdrive 【from Roblox】 BPM 187 / 2026/10/26 / 2:09 / J-CORE / GAME MUSIC / DARK SYNTHWAVE / COMMISSION
- セイクリッド ルイン pixilnoise remix BPM 215 / 2026/09/27 / 2:01 / GOTHIC HARDCORE / RHYTHM GAME / HARDCORE / REMIX
Artwork: assets/releases/{cosmoxerex, anemone_mirage, magical_overdrive,
skyline_overdrive, sacred_ruin_pixilnoise_remix}.webp (ARTWORK // 24-28)
HOME: LATEST RELEASE = cosmoxerex, latest four = the four newest.

Automatic badges / filter categories: assets/js/release-tags.js (HOME + RELEASE)
- Badges are no longer written in the HTML; they are generated:
  REMIX      "remix" in the title (or hint)
  ALBUM      "ep" / "album" as a word in the title, e.g. 【from ○○ ep】
  COLLAB     " x " / " × " / " & " in the artist line (feat. is not collab)
  COMMISSION hint only: data-tags="commission"
- Filter categories come from the GENRE line + hint words when a card has no
  data-categories. Older cards keep their hand-set data-categories.
  HARD: hardcore / speedcore / artcore / j-core / rhythm game / dubstep / neuro ...
  MELODIC: melodic   VOCAL: vocal / vocaloid / 歌もの / feat.
  POP: pop / kawaii  EXPERIMENTAL: experimental / くせもの / ???
- Hint words go in data-tags (Japanese OK). Prefix "-" to cancel one: data-tags="-melodic".
  Checked against all 23 existing cards: same badges and categories as before.

Adding a song: copy a card in release.html, change title / artist / BPM / length /
date / GENRE line / jacket / link, and put your notes in data-tags, e.g.
  data-tags="melodic 歌もの くせもの commission"


PIXILNOISE PERSONAL SITE v81 WORKS UPDATE
=========================================
- Base: v80 (with Anemone Mirage "feat. Miku Hatsune" and CHAOS fixes).
WORKS > GENERAL WORKS (now 03 PROJECTS), newest first:
- WORK // 003 Skyline Overdrive — 2026 / GAME MUSIC / COMMISSION
  VGen経由の依頼で楽曲制作 / Robloxゲームの紹介動画・ゲーム内BGMとして使用
  Commissioned via VGen for a Roblox game, used in its promotional video and as in-game music.
  Link: https://youtu.be/h4TTgfaZqEg
WORKS > RHYTHM GAME WORKS (now 02 PROJECTS), newest first:
- WORK // RG02 Primordial World B — 2026 / RHYTHM GAME / ADOPTED
  8ave.-オクターブ- 第2回楽曲公募 / 過去作「Primordial World B」採用
  Previously released track selected in the 2nd 8ave. -Octave- Music Contest.
  Link: announcement post on X https://twitter.com/8ave_official/status/2121543672995234049


PIXILNOISE PERSONAL SITE v82 HOME LIGHT FIELD
=============================================
- Base: v81 WORKS update.
- HOME: the WebGL 3D scene (v75–v79) is removed.
- New background (assets/js/motion.js, same file name): soft orbs of light drift
  upward and bob gently, with tiny twinkling specks and a slowly moving nebula glow.
  - Lights and specks glide away from the mouse cursor and spring back (touch: finger).
  - Near lights move a little more than far ones when scrolling (light parallax).
  - DARK: additive glow in the site's blue / violet / cyan tones. LIGHT: soft blue-gray.
- Lightweight: one 2D canvas, no WebGL; pre-rendered glow sprites; ~30fps in the hero,
  ~20fps below it; capped render scale; stops in hidden tabs; prefers-reduced-motion
  shows a still frame. Nebula is CSS (transform animation on the compositor).
- Page layout, text, release cards and all other pages are unchanged.


PIXILNOISE PERSONAL SITE v83 3D REMOVED / LIGHTWEIGHT 2
=======================================================
- Base: v82.
3D removed completely
- assets/js/motion.js (WebGL scene + its loader) is DELETED. It was also loaded on
  every non-HOME page for nothing; those tags are gone.
- HOME light field now lives in assets/js/home-lights.js (HOME only).
- motion.css: all v74 artwork-crossfade / v75–v79 3D stage rules removed;
  HOME background classes renamed to .home-bg / .home-bg-stage / .home-bg-canvas.
- All local CSS/JS links carry ?v=83 so browsers fetch the new files instead of
  an old cached copy (bump the number when these files change again).
Lightweight
- Animation loops are timer-scheduled instead of running at every screen refresh:
  HOME lights 30fps with the mouse / 20fps idle / 15fps below the hero;
  background stars 30fps with the mouse / 15fps idle; glow sleeps when still.
- RELEASE: RANDOM SELECT pulse no longer animates box-shadow (repaint every frame);
  card float and COMING SOON noise pause while the card is off screen.
- Revealed elements drop will-change (no more dozens of permanent GPU layers).
- Cursor glow uses normal transparency instead of mix-blend-mode.
- Page change: fade-out 0.52s -> 0.22s (link delay 520ms -> 230ms), fade-in 0.72s -> 0.38s.
- Idle rendering work measured in headless Chrome (main thread, ms per second):
  RELEASE ~141 -> ~21, CONTACT ~69 -> ~12, WORKS ~29 -> ~8, HOME ~50 -> ~42.
Upload note: delete assets/js/motion.js from the repository.


PIXILNOISE PERSONAL SITE v84 OPEN CALL — 2027 SPRING M3
=======================================================
- Base: v83. No existing page or feature removed.
New files
- opencall-2027-spring-m3.html     Open-call page (direct URL for sharing on X):
  https://pixilnoise.github.io/pixilnoiseweb/opencall-2027-spring-m3.html
  Own <title>, description, canonical, OGP and X card.
- assets/opencall/2027-spring-m3.js  SETTINGS: every text (JA/EN), status, Discord URL,
  requirements, schedule dates, steps, terms, FAQ. Edit only this file.
- assets/opencall/ogp-2027-spring-m3.jpg  1200x630 share image (typography + SVG, no AI image;
  no status text on it, so it stays valid when the status changes).
- assets/js/opencall.js   Renderer (shared by future open calls).
- assets/css/opencall.css Styles (shared by future open calls).
Changed files
- event.html: new card "2027 SPRING M3 — OPEN CALL" (links to the page; its status label
  follows the settings file).
- assets/js/lang.js: English for the EVENT card text. All pages: lang.js?v=84.

Settings to fill in later (assets/opencall/2027-spring-m3.js)
- status: 'coming-soon' -> 'open' -> 'closed' -> 'results'
  (check other states without publishing: add ?preview=open to the page URL)
- discordInvite: 'https://discord.gg/...'  (empty = all 3 Discord buttons disabled)
- schedule[].date: 'YYYY-MM-DD' or text; null = TBA. key 'deadline' also shows in the hero.
- requirements: values and tentative:true (仮 mark); REWARD is null (TBA)
- termsFinal: true once the terms are official (removes the DRAFT notice)
- faq[].a: null = TBA. Only fill when decided.
- results.url: announcement link for the RESULTS state.
- OGP text in opencall-2027-spring-m3.html <head> says "募集準備中" in the description:
  update it when submissions open.

Reusing for a future open call
1. Copy assets/opencall/2027-spring-m3.js to assets/opencall/<new-id>.js and edit.
2. Copy opencall-2027-spring-m3.html to opencall-<new-id>.html; change <title>,
   description, og:/twitter: tags, og:url, og:image, and the settings <script src>.
3. Add an EVENT card linking to it with data-opencall-status="<new-id>"
   (load that settings file + opencall.js on event.html).


PIXILNOISE PERSONAL SITE v85 OPEN CALL DESIGN TONE-DOWN
=======================================================
- Base: v84.
- Open-call page: rhythm-game motifs removed (lanes, falling notes, judgement line, code text,
  slanted title). Hero visual is now a compilation disc: grooves, 12 track-slot arcs, the
  album name around the label, turning very slowly (stops for reduced motion).
- Share image assets/opencall/ogp-2027-spring-m3.jpg redrawn with the same disc.
- Page text / settings unchanged (edit assets/opencall/2027-spring-m3.js).
- opencall.css / opencall.js loaded with ?v=85.

Local preview note
- Do not open the HTML straight from inside the .zip: Windows then extracts only that one
  HTML file to a Temp folder, so CSS / scripts / images are missing and the page breaks
  (huge black icons). Right-click the zip > "すべて展開" (Extract All), then open the
  extracted index.html.


PIXILNOISE PERSONAL SITE v86 XERØ//POINT / LIGHT FIELD
======================================================
- Base: v85.
Light field ("fuyofuyo" lights that run from the cursor)
- assets/js/lights.js replaces assets/js/home-lights.js (delete the old file from the repo).
  Any page with <body data-lights> gets it: now HOME and the open-call page.
- Brighter, larger and a few more lights than v83. Same frame-rate limits (30/20/15fps).
- OS "reduce motion" setting: one still frame (no drifting), by design.
- background.js skips its own stars on data-lights pages (they would be hidden anyway).
Open call content (assets/opencall/2027-spring-m3.js)
- Album title: XERØ//POINT. Host: pixilnoise. Wording unified as "pixilnoise主催 ØVERCORE sound team".
- Discord invite set: https://discord.gg/v8c6NS2HtG (all Discord buttons active).
- New setting submitFormUrl: entry-form URL. The form button is active only when
  status is 'open' and the URL is set; otherwise "応募フォーム 準備中".
- Genre: no restriction (tracks for rhythm games). Length 2–3 min (flexible). Fee: free.
  1 track per person (a collaboration counts as a separate artist name). New tracks only.
  Vocals OK. Selection quality judged by the organizers. Creators may publish their track
  from one week after the CD release. No need to attend M3. Reward still TBA.
- Terms: 01 now says new/unreleased original; publishing rule added; terms still DRAFT.
Open call UI
- Hero settles in line by line on open; FAQ slides open/closed; buttons, FAQ rows and the
  EVENT card lift slightly on hover. Panels are translucent so the lights show through.
- OGP title/description/image updated (XERØ//POINT, pixilnoise主催).
Cache versions: lights.js / opencall.* / background.js / motion.css ?v=86, lang.js ?v=86.


PIXILNOISE PERSONAL SITE v87 LIGHTWEIGHT 3
==========================================
- Base: v86.
- Light field (assets/js/lights.js): drawn at half resolution and stretched by CSS
  (soft glow looks the same, 4x fewer pixels per frame); slightly fewer lights/specks;
  10fps once the first screen is scrolled away.
- HOME / open call: the background nebula glow is now static (its endless CSS animation
  kept the screen redrawing about 60 times a second).
- Open call: the disc no longer rotates (rotating an SVG repaints it every frame; idle
  layout went from ~21/s to 0 and repaints from ~17/s to 0).
- FAQ: answers fade / slide in with transform + opacity only. v86 animated the height,
  which recalculated the page layout every frame and stuttered.
- Cache versions: lights.js / opencall.* / motion.css ?v=87.


PIXILNOISE PERSONAL SITE v88 AI TRAINING OPT-OUT
================================================
- Base: v87.
- Every page: <meta name="robots" content="noai, noimageai"> (a "do not use for AI
  training" marker; not an official standard, honoured by some crawlers only).
- robots.txt (delivered separately) blocks AI-training crawlers (GPTBot, ClaudeBot,
  anthropic-ai, Google-Extended, Applebot-Extended, CCBot, Bytespider, meta-externalagent,
  cohere) and allows everything else (Google / Bing / AI search keep working).
  IMPORTANT: crawlers only read https://pixilnoise.github.io/robots.txt (domain root).
  A robots.txt inside /pixilnoiseweb/ is ignored, so it goes in the repository named
  exactly "pixilnoise.github.io" (create it if it does not exist, with GitHub Pages on).


PIXILNOISE PERSONAL SITE v89 OPEN CALL — CONDITIONS UPDATE
==========================================================
- Base: v88. Status stays COMING SOON (open only after the entry form is ready and
  the terms have had their final review).
Renderer (assets/js/opencall.js) — reusable additions
- sections: page order list; numbering follows it. Extra sections come from `info`
  (title, rows with planned / tentative marks, notes).
- terms: groups { title, items }, items may have a sub-list (list: [...]);
  termsMeta { version, updated } shown above the terms.
- schedule items: time (e.g. '23:59 JST') and planned: true (予定 / PLANNED mark);
  scheduleNote under the timeline. Hero deadline shows date + time.
- value marks: 仮/TBC (tentative), 予定/PLANNED (planned), TBA (null).
Settings (assets/opencall/2027-spring-m3.js)
- Entries: unreleased original tracks (new or older unpublished). Not accepted: published
  in full / sold / distributed / under review elsewhere. WIP partial previews OK.
  Unselected tracks: no rights kept, free to use.
- New sections: RELEASE & DISTRIBUTION, BENEFITS & CD PURCHASE, GENERATIVE AI.
- Schedule: 9 dated items (2026.12.05 – 2027.05.02), planned ones marked.
- Terms Ver.0.3 (draft), 2026-12-05: 21 items in 4 groups (entries / copyright & licence /
  after selection / benefits, release & other). FAQ: 20 questions.
- OGP description updated (unreleased originals, deadline, planned open date).


PIXILNOISE PERSONAL SITE v90 OPEN CALL — READABILITY + TERMS Ver.0.4
=====================================================================
- Base: v89. Status stays COMING SOON; the submit button stays disabled until
  submitFormUrl is set and status is 'open'.
Layout (assets/js/opencall.js + assets/css/opencall.css, both rewritten)
- Order: hero / about / requirements / schedule / how to submit / release & benefits /
  terms & copyright / FAQ. The separate GENERATIVE AI section is gone (AI rules now in
  requirements and terms).
- Hero: XERØ//POINT as the title, ØVERCORE sound team, 1st Compilation Album, 2027 SPRING M3,
  a one-line lead, then STATUS / OPENS / DEADLINE side by side, Discord + submit buttons.
- Requirements: six key conditions in large type, details as quiet rows (no boxed cards).
- Terms: version + date, "read these before you enter" key terms always visible, full terms
  in 9 accordion groups (37 items). FAQ: 17 questions in 3 accordion groups.
- Fewer frames/labels, wider spacing, line length capped (~40–50 characters per line).
- Removed: the duplicate COMING SOON notice bar under the hero.
Content (assets/opencall/2027-spring-m3.js)
- Added terms: samples & voice material, generative AI (allowed / not allowed lists,
  follow product terms, ask on Discord when unsure, visual policy), collaborations,
  Content ID, review criteria, handling during the call.
- Audio specs (review / final), required form info (10 items), planned consent items (4).
- FAQ: 4 new questions; similar ones merged.
- Terms Ver.0.4 (draft), updated 2026-12-05.


PIXILNOISE PERSONAL SITE v91 OPEN CALL CONCEPT
==============================================
- Base: v90.
- ABOUT now opens with a CONCEPT block (settings: `concept`): a large statement
  ("If this track were in a rhythm game, I'd want to play it") and two paragraphs
  (imagine it as a featured track in a real or imaginary rhythm game; build a world of
  its own for each track). The previous ABOUT lines follow below, shortened.
- Required info: "楽曲コメント" is now "楽曲コメント（世界観・設定など）" (still optional).
- No conditions or terms changed. Cache versions ?v=92.


PIXILNOISE PERSONAL SITE v92 XERØ//POINT ARTWORK
================================================
- Base: v91.
- EVENT: only the "XERØ//POINT — 2027 SPRING M3 OPEN CALL" card remains
  (CURRENT PROJECT / NEW EVENT / RELEASE EVENT placeholders removed).
- Open call hero: the disc graphic is replaced by the finished album artwork
  (assets/opencall/xero_point_jacket.webp, 960px, from 1stXEROP.jpg). It floats gently and is
  tilted in 3D with a light sheen and a soft shadow that breathes with it; it straightens a
  little on hover. GPU-only animation, paused when off screen and for reduced motion.
  Settings: hero.jacket in assets/opencall/2027-spring-m3.js (remove it to get the disc back).
  Tablet / phone: the artwork sits above the title.
- Cache versions ?v=93 / ?v=94.
- v92.1: artwork tilt mirrored (now turned toward the text). opencall.css ?v=95.


PIXILNOISE PERSONAL SITE v93 XERØ//POINT SUBMISSIONS OPEN
=========================================================
- Base: v92.1. JA / EN both updated.
- Status: COMING SOON -> NOW OPEN / 募集受付中 (green). Start date 2026.12.07 (no longer
  "planned"); deadline unchanged (2027.02.14 23:59 JST). The "in preparation" note was removed.
- Entries go through the official Discord server (settings: submitVia: 'discord').
  Buttons: "Discordに参加して応募" (existing invite) + "応募方法を見る" (scrolls to HOW TO SUBMIT),
  with the note `submitNote` under them in the hero, HOW TO SUBMIT and the bottom.
  The entry form URL is NOT published on the website (it is only inside the server).
- Requirements / steps / FAQ / key terms rewritten for Discord-only submission.
- New terms groups: Discordサーバーへの参加, 未成年者の応募, 制作費用・収益・採用特典
  (the old reward item was merged into it; the ¥1,000 CD price for selected artists is kept).
  "特典・頒布・その他" is now "頒布・その他". Terms Ver.0.5 (draft), updated 2026-12-07.
- OGP / meta description and noscript text updated for the open status.
- Cache versions: settings / opencall.js ?v=94, opencall.css ?v=96.


PIXILNOISE PERSONAL SITE v94 XERØ//POINT TERMS 1.0
==================================================
- Base: v93. Settings file only (+ cache version). JA / EN both updated.
- Album structure (ABOUT, requirements, review terms, FAQ): two releases of 10 tracks each,
  about 20 tracks for now; may change. Team slots and open-call slots are separate.
- Review: guest judges (external composers) planned, details later; not first come, first
  served; five criteria; all judges equal in the final review.
- New terms group "応募楽曲・応募者情報の取り扱い" (shared with organizers and guest judges for
  selection only); replaces the old single "応募者の情報…" line. New FAQ for review and data.
- Entry form exists (Google Form, only inside Discord): "予定" removed from the consent items.
- termsFinal: true, Ver.1.0（正式版）, updated 2026-12-07.
- Cache version: settings ?v=95.


PIXILNOISE PERSONAL SITE v95 REVIEW FEEDBACK
============================================
- Base: v94. Settings file only (+ cache version ?v=96). JA / EN both updated.
- Term 32: results are sent individually; comments / feedback from the judges are planned for
  selected tracks only; no individual feedback for tracks not selected.
- Same change in the requirements (REVIEW row) and the FAQ (who reviews / how).
- RELEASE & BENEFITS: new row "審査員によるコメント・講評 — 採用楽曲に提供 (予定)".
- Terms Ver.1.1（正式版）, last updated 2026-12-07.
