# English Mind Map — Plan

Visualize English language topics as interactive mind maps. Content is written
as indented Markdown; the site renders each file as a mind map.

Personal project → portfolio.

## Branches

- `main` — deploy only (GitHub Pages builds from here)
- `dev` — all development work; merge into `main` to release

## Stack

| Concern | Choice |
|---|---|
| Framework | Astro + TypeScript (static output) |
| Mind map | `markmap-lib` (build-time parse) + `markmap-view` (client render) + `markmap-toolbar` |
| Search | Build-time JSON index of node paths + Fuse.js |
| Dark mode | CSS variables + `prefers-color-scheme` + toggle |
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
  components/
    MindMap.astro
  layouts/Base.astro
  lib/topics.ts
  styles/global.css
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

Start a node with a label so the site can style each kind differently later.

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

## Roadmap

1. [x] Scaffold Astro + render Part of Speech map from `.md`
2. [x] Multi-topic home page (sorted by `order`), styled
3. [ ] Extras: dark mode, mobile, toolbar, search, label styling (`Form:` / `Use:` / `Ex:` / `Th:`)
4. [ ] Deploy: GitHub Actions → GitHub Pages from `main`
5. [ ] Content: write the remaining topics (27 total)
6. [ ] Improve: node interactions, styling, admin editor
