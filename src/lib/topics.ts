import { getCollection, type CollectionEntry } from 'astro:content';

export type Topic = CollectionEntry<'topics'>;

/** "01-part-of-speech" -> "part-of-speech" */
export const topicSlug = (topic: Topic) => topic.id.replace(/^\d+-/, '');

export async function getTopics(): Promise<Topic[]> {
  const topics = await getCollection('topics');
  return topics.sort((a, b) => a.data.order - b.data.order);
}

/** Prefix a path with the site base (needed once deployed under /repo-name/). */
export const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
