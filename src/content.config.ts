import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().positive(),
    description: z.string().optional(),
    // Passed straight to markmap (initialExpandLevel, colorFreezeLevel, ...)
    markmap: z.record(z.string(), z.unknown()).optional(),
  }),
});

export const collections = { topics };
