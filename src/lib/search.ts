/** Shape of /search-index.json, shared by the endpoint and the client. */
export interface SearchIndex {
  topics: { slug: string; title: string }[];
  nodes: SearchNode[];
}

export interface SearchNode {
  /** Index into `topics`. */
  t: number;
  /** Child-index path from the root, e.g. "0.2.1". */
  p: string;
  /** Plain text of the node. */
  x: string;
  /** Plain-text labels of the ancestors below the root. */
  a: string[];
}
