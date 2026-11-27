import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    emoji: z.string().optional(),
    category: z.string().optional(),
    readTime: z.number().optional(),
  }),
});

export const collections = { blog };
