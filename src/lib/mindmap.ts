import { Transformer } from 'markmap-lib';

export type MapNode = ReturnType<Transformer['transform']>['root'];

/** Node labels from the content rules in PLAN.md (`- Form: S + V`). */
export const LABELS = { Form: 'form', Use: 'use', Ex: 'ex', Th: 'th' } as const;

const LABEL_RE = /^(Form|Use|Ex|Th):\s*/;

const transformer = new Transformer();
const cache = new Map<string, MapNode>();

/** Markdown -> markmap tree. Cached: every page parses every topic once. */
export function parseMap(markdown: string): MapNode {
  let root = cache.get(markdown);
  if (!root) {
    root = transformer.transform(markdown).root;
    cache.set(markdown, root);
  }
  return root;
}

/** Calls `fn` for every node, depth-first, with its child-index path ("0.2.1"). */
export function walk(
  node: MapNode,
  fn: (node: MapNode, path: number[], ancestors: MapNode[]) => void,
  path: number[] = [],
  ancestors: MapNode[] = [],
) {
  fn(node, path, ancestors);
  node.children.forEach((child, i) => walk(child, fn, [...path, i], [...ancestors, node]));
}

/**
 * markdown-it writes every non-ASCII character as a numeric entity (Thai is
 * `&#xe01;`), which makes the payload ~8x bigger. Decode those back to
 * characters; markup-significant ones (`&lt;`, `&amp;` ...) stay escaped.
 */
const decodeNumeric = (html: string) =>
  html.replace(/&#(x[0-9a-f]+|\d+);/gi, (entity, code: string) => {
    const cp = codePoint(code);
    return cp > 0x7f ? String.fromCodePoint(cp) : entity;
  });

const codePoint = (code: string) =>
  code[0] === 'x' || code[0] === 'X' ? parseInt(code.slice(1), 16) : Number(code);

/** Node HTML -> plain text. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (_, code: string) => String.fromCodePoint(codePoint(code)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Wrap a node's label in styleable markup and colour the ✗ / ✓ marks. */
function decorateContent(html: string): string {
  let out = decodeNumeric(html)
    .replace(/✗/g, '<span class="mm-mark mm-wrong">✗</span>')
    .replace(/✓/g, '<span class="mm-mark mm-right">✓</span>');

  const m = LABEL_RE.exec(out);
  if (m) {
    const kind = LABELS[m[1] as keyof typeof LABELS];
    let body = out.slice(m[0].length);
    if (kind === 'ex') body = muteNote(body);
    out = `<span class="mm-node mm-${kind}"><span class="mm-tag">${m[1]}</span> ${body}</span>`;
  }
  return out;
}

/**
 * `Ex: *example* (Thai note)` → wrap everything after the last italic run in
 * `.mm-note`, so the English example reads first and the note second.
 */
function muteNote(html: string): string {
  const end = html.lastIndexOf('</em>');
  if (end < 0) return html;
  const cut = end + '</em>'.length;
  const tail = html.slice(cut);
  return tail.trim() ? `${html.slice(0, cut)}<span class="mm-note">${tail}</span>` : html;
}

/** A copy of the tree with display-ready content (labels styled, entities decoded). */
export function decorateMap(root: MapNode): MapNode {
  const copy = (node: MapNode): MapNode => ({
    ...node,
    content: decorateContent(node.content),
    children: node.children.map(copy),
  });
  return copy(root);
}
