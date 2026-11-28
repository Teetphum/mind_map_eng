# English Mind Map — Plan

Visualize English language topics as interactive mind maps. Content is written
as indented Markdown; the site renders each file as a mind map.

Personal project → portfolio.

## Branches

- `main` — deploy only (GitHub Pages builds from here)
- `dev` — all development work; merge into `main` to release

## Deploy

`.github/workflows/deploy.yml` builds and deploys on every push to `main` (or
manually via *Run workflow*). `site` / `base` in `astro.config.mjs` come from
`actions/configure-pages` (`SITE_ORIGIN` / `SITE_BASE`), so the repo name is
never hard-coded. Locally they are unset and the site is served at `/`.

Internal links must go through `withBase()` (`src/lib/topics.ts`), never a bare `/path`.

Live: https://teetphum.github.io/mind_map_eng/

One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

## Stack

| Concern | Choice |
|---|---|
| Framework | Astro + TypeScript (static output) |
| Mind map | `markmap-lib` (build-time parse) + `markmap-view` (client render) + `markmap-toolbar` |
| Search | Build-time JSON index of node paths + Fuse.js |
| Dark mode | CSS variables (`light-dark()`) + `prefers-color-scheme` + toggle (saved in `localStorage`) |
| Hosting | GitHub Pages via GitHub Actions |
| Admin editing (later) | Decap CMS or custom editor writing the same `.md` files |

## Structure

```
src/
  content/topics/      # one .md per topic: 01-part-of-speech.md, ...
  content.config.ts    # topic frontmatter schema
  pages/
    index.astro        # topic list
    topics/[slug].astro
    verbs.astro        # V1 / V2 / V3 irregular verb table (data: src/data/verbs.ts)
    ielts.astro        # IELTS word list + guess-the-meaning quiz (data: src/data/ielts/)
    search-index.json.ts # build-time search index (every node of every map)
  data/verbs.ts        # irregular verbs (V1, V2, V3, Thai); pattern is computed
  data/ielts/*.txt     # IELTS words: word | pos | Thai | IPA | Thai pronunciation | example
  data/ielts.ts        # parses the .txt files (bad line or duplicate word = build error)
  components/
    BackLink.astro     # "All topics" pill
    FilterField.astro  # filter box for list pages ("/" focuses it)
    FilterChips.astro  # one-of-many filter buttons (fires `chipchange`)
    MindMap.astro      # map + toolbar + reveal-a-node
    Search.astro       # Fuse.js search box (home: all maps, topic: this map first)
    ThemeToggle.astro
  layouts/Base.astro
  lib/
    mindmap.ts         # parse, walk, plain text, label decoration
    search.ts          # search index types
    topics.ts
  styles/global.css    # theme variables + label styles
```

## Content rules (rule of thumb)

Each topic is `src/content/topics/NN-slug.md`. `NN` controls file order only;
the URL is `/topics/slug/`. Display order comes from `order` in frontmatter.

```markdown
---
title: Part of Speech        # required
order: 1                     # required, sort order on home page
description: The 8 word classes in English
markmap:                     # optional markmap options
  initialExpandLevel: 2
  colorFreezeLevel: 2
---

# Part of Speech                 # one H1 = root node
- Verb                           # category: plain text
  - Shows an action or a state   # definition / explanation: plain text
  - Linking
    - Form: S + be + C           # structure / formula
    - Use: describe the subject  # when to use it
    - Ex: *be, seem, become* (กริยาเชื่อม: เป็น, ดูเหมือน, กลายเป็น)
    - Ex: *She **is** a teacher.* (is = กริยาเชื่อม She กับ a teacher)
    - Th: เธอเป็นครู             # Thai translation of the concept / sentence
```

### Labels

Start a node with a label; the map shows it as a coloured tag (`FORM`, `USE`, `EX`, `TH`).
`✗` / `✓` anywhere in a node are coloured red / green.

| Label | Meaning | Example |
|---|---|---|
| *(none)* | category, sub-category, definition | `- Countable` |
| `Form:` | structure / formula | `- Form: S + Aux + not + V` |
| `Use:` | when / why to use it | `- Use: habits, facts` |
| `Ex:` | example words or sentence | `- Ex: *She **is** a teacher.* (...)` |
| `Th:` | Thai translation | `- Th: เธอเป็นครู` |

### Inside `Ex:`

| Part | Write | Renders as |
|---|---|---|
| Example | `*italic*` | blue italic |
| Target word | `**bold**` inside the italic | bold, underlined |
| Thai note | `( ... )` after the example | normal text |

Thai note rules:
- Sentence example: explain the **bold** word: `(is = กริยาเชื่อม She กับ a teacher)`
- Word-list example: name the group + translate: `(กริยาแสดงการกระทำ: วิ่ง, เขียน, กิน)`
- Wrong / right example: mark with ✗ / ✓ and explain why: `✗ (ขาดประโยคหลัก)`

### Gotchas

- Indent with 2 spaces. One idea per node.
- Bold on punctuation inside italic breaks: `*late**;** I'm*` ✗. Bold a word instead.
- `<!-- ... -->` comments are ignored. Use them for drafts and templates.
- A node starting with `number.` becomes a nested numbered list (empty node): `- 1. Negative` ✗. Escape the dot: `- 1\. Negative` ✓.

### Map interactions

- Click a node's text (or its dot) to open / close it; Ctrl/⌘-click does the whole branch.
- Opening a node pans the map just enough to show its children (on phones: lines them up on the left).
- Selecting text doesn't toggle, so examples can still be copied.
- One **selected node**: set by a click, the arrow keys, a search result or a `#n=` link.
  It has a ring while the map has focus, and the URL always points at it (`#n=…`).
- Toolbar **Copy link** copies the selected node's link (toast confirms which node).
- Keyboard (map focused): ←/→ close/open or go to parent/first child, ↑/↓ siblings,
  Enter/Space open/close, Home = root. A live region reads each node out for screen readers.
- Picking a search result hands the keyboard to the map, so arrows carry on from there.

### Links to a node

`/topics/<slug>/#n=2.1.0` opens the map with that node revealed, centred and
highlighted. The number is the child-index path from the root (0-based). Search
results use the same links.

## Content status

| # | Topic | Status |
|---|---|---|
| 1 | Part of Speech | Draft |
| 2 | Sentence | Draft |
| 3 | Noun | Draft |
| 4 | Article | Draft |
| 5 | Pronoun | Draft |
| 6 | English Numeral | Draft |
| 7 | Adjective | Draft |
| 8 | Verb | Draft |
| 9 | Special verb | Draft |
| 10 | Agreement of subject and verb | ⚠️ **Needs refine + in-depth review** |
| 11 | Question | Draft |
| 12 | Adverb | Draft |
| 13 | Preposition | Draft |
| 14 | Conjunction | Draft |
| 15 | Tense | Draft |
| 16 | Relative clause | Draft |
| 17 | Active and Passive voice | Draft |
| 18 | If-Clause (Conditional sentence) | Draft |
| 19 | Wish | Draft |
| 20 | Comparison | Draft |
| 21 | Question tag | Draft |
| 22 | Short response | Draft |
| 23 | Direct and indirect speech | Draft |
| 24 | Very, enough, too | Draft |
| 25 | So ... that, such ... that | Draft |
| 26 | Another, other, the other, each other, one another | Draft |
| 27 | Regular verb and Irregular verb | Draft |

## Roadmap

1. [x] Scaffold Astro + render Part of Speech map from `.md`
2. [x] Multi-topic home page (sorted by `order`), styled
3. [x] Extras: dark mode, mobile, toolbar, search, label styling (`Form:` / `Use:` / `Ex:` / `Th:`)
4. [x] Deploy: GitHub Actions → GitHub Pages from `main`
5. [x] Content: write the remaining topics (27 total)
6. [ ] Improve: node interactions, styling, admin editor
