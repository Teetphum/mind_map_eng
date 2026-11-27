import { getCollection, type CollectionEntry } from 'astro:content';
import { parseMap, plainText, type MapNode } from './mindmap';

export type Topic = CollectionEntry<'topics'>;

export interface TopicStats {
  /** Plain-text labels of the root's direct children. */
  branches: string[];
  /** Every node under the root (root itself excluded). */
  nodeCount: number;
}

const countNodes = (node: MapNode): number =>
  node.children.reduce((sum, child) => sum + 1 + countNodes(child), 0);

/** The topic's mind map tree, exactly as the page renders it (before decoration). */
export const topicMap = (topic: Topic) => parseMap(topic.body ?? '');

/** Shape of a topic's mind map, read from the same tree the map renders. */
export function topicStats(topic: Topic): TopicStats {
  const root = topicMap(topic);
  return {
    branches: root.children.map((child) => plainText(child.content)),
    nodeCount: countNodes(root),
  };
}

/** "01-part-of-speech" -> "part-of-speech" */
export const topicSlug = (topic: Topic) => topic.id.replace(/^\d+-/, '');

export async function getTopics(): Promise<Topic[]> {
  const topics = await getCollection('topics');
  return topics.sort((a, b) => a.data.order - b.data.order);
}

/** Prefix a path with the site base (needed once deployed under /repo-name/). */
export const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
