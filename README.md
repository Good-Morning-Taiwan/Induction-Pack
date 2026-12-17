# 早安臺灣 Good Morning Taiwan

A bilingual (中文／English) induction guide for international students at
the University of Taipei. It is a static site: plain HTML, CSS and
JavaScript with no build step. Open `index.html` in a browser to view it.

## How the site is put together

`index.html` is the **shell**: the top bar, the page menu and the area where
pages appear. Each topic is its own page in its own folder. `main.js` opens
each one in a new `<iframe>`; reusing an old one breaks the Back button.

```
index.html          Shell: top bar, menu, page frames
shell.css           Shell styles
main.js             Shell behaviour: menu, page switching, remembering the page
logo.png

shared/
  tokens.css        Colours and fonts for the whole site. Edit colours here.
  guide.css         Components shared by Arrival, Campus, Living and Career
  page.css          Typography polish, focus outline, prev/next links, back-to-top
  page.js           Prev/next links, back-to-top, links between pages
  icons.js          Line icons (SVG) used in badges and cards across the pages

Home/               首頁 Home
Daily_Shopping/     日常採買
City_Exploration/   城市探索
Public_Transport/   公共運輸
Laws_Regulations/   生活法規
Arrival_Admin/      入學手續
Campus_Resources/   校園資源
Living_Guide/       在臺生活
Career_Path/        畢業職涯
Review/             心得（組員心得與製作團隊）
```

Every page folder has an `index.html` and a `styles.css`. Pages load their
CSS in this order, so later files can override earlier ones:

1. `../shared/tokens.css`
2. `../shared/guide.css` (only the four pages that use the shared components)
3. `styles.css` (the page's own styles)
4. `../shared/page.css`

## Common edits

- **Change a colour or font across the site:** edit `shared/tokens.css`.
- **Edit a page's text:** edit that folder's `index.html`. Every section
  has the Chinese text first, then the English in a
  `<p class="en" lang="en">`.
- **After changing a page's content:** update the date in its footer line
  `<p class="updated">最後更新 <span lang="en">Last updated</span>：…</p>`.
  The footer styles live in `shared/page.css`, so pages do not style their
  own footer.
- **Link to another page from inside a page:** use
  `<a href="../index.html#Folder_Name" target="_top">`. `shared/page.js`
  turns it into an in-place page switch.
- **Use or add an icon:** icons are drawn in `shared/icons.js`. A page that
  uses them loads `../shared/icons.js` and writes
  `<svg class="gm-icon" aria-hidden="true"><use href="#i-cart"></use></svg>`.
  The icon takes the text colour, and its size from the `font-size` of the
  element around it.
- **Add a page:**
  1. Copy an existing page folder and rename it.
  2. Add a menu button for it in `index.html`.
  3. Add it to the `PAGES` list in `shared/page.js`, in the same order as
     the menu.

## Conventions

- 臺 is used for 臺灣, 臺北 and phrases such as 來臺／在臺／留臺. Official names
  keep their own spelling (台灣大哥大, 台灣就業通). Everyday words such as
  平台, 櫃台 and 服務台 keep 台.
- Text that comes from the UTaipei Office of International Affairs is
  credited at the bottom of the page it appears on.
- **Languages:** mark every English element with `lang="en"` (including
  `.en`, `.nav-en` and English `<small>` labels). Chinese inside an English
  sentence goes in `<span lang="zh-Hant">`. Styles key on the `.en` class,
  not on `lang`, so adding `lang` does not change how text looks.
- **Colours:** use the variables in `shared/tokens.css` instead of hex
  values. If a new colour is needed in more than one place, add it there
  with a comment.
- **Photos:** prefer Wikimedia Commons (CC licences), official or
  public-institution images, or the team's own photos. Do not use free-stock
  sites whose licences can change. Credit every photo next to it with the
  author, source and licence, and link to the source page (for Commons, the
  `File:` page). Resize photos to at most 1400 px wide (JPEG, quality ~80)
  before adding them.
- **Links:** use the real address, not a short link such as reurl.cc, so
  readers can see where a link goes and it keeps working.
