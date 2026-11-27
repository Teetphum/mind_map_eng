import type { APIRoute } from 'astro';
import { plainText, walk } from '../lib/mindmap';
import type { SearchIndex } from '../lib/search';
import { getTopics, topicMap, topicSlug } from '../lib/topics';

/** Every node of every map, for the client-side Fuse.js search. */
export const GET: APIRoute = async () => {
  const topics = await getTopics();
  const index: SearchIndex = { topics: [], nodes: [] };

  topics.forEach((topic, t) => {
    index.topics.push({ slug: topicSlug(topic), title: topic.data.title });
    walk(topicMap(topic), (node, path, ancestors) => {
      if (!path.length) return; // the root is the topic itself
      index.nodes.push({
        t,
        p: path.join('.'),
        x: plainText(node.content),
        a: ancestors.slice(1).map((a) => plainText(a.content)),
      });
    });
  });

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
};
