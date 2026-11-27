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
| Export | SVG → canvas → PNG; PDF via print stylesheet |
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

# Part of Speech             # one H1 = root node
- Noun                       # category: plain text
  - Names a person, place... # definition / explanation: plain text
  - Countable
    - *a book, two apples*   # example words: *italic*
    - *I have **two** cats.* # example sentence: *italic*, target word **bold**
```

| Write | Means | Renders as |
|---|---|---|
| `- Noun` | category / sub-category | normal text |
| `- Names a person...` | definition or explanation | normal text |
| `- *run, write, eat*` | example words | blue italic |
| `- *She **is** a teacher.*` | example sentence, **bold** = target word | blue italic, target word underlined |

Keep nesting by 2 spaces. One idea per node.

## Roadmap

1. [ ] Scaffold Astro + render Part of Speech map from `.md`
2. [ ] Multi-topic home page (sorted by `order`), styled
3. [ ] Extras: dark mode, mobile, toolbar, search, PNG/PDF export
4. [ ] Deploy: GitHub Actions → GitHub Pages from `main`
5. [ ] Content: write the remaining topics (27 total)
6. [ ] Improve: node interactions, styling, admin editor
