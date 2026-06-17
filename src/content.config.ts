import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdoc,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    categories: z.array(z.string()).optional(),
    keywords: z.array(z.string()).optional(),
    image: z.string().optional(),
    date: z.union([z.string(), z.date()]).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const landingCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdoc,mdx}', base: './src/content/landing' }),
  schema: z.object({
    headline: z.string(),
    subheadline: z.string(),
  }),
});

export const collections = {
  posts: postsCollection,
  landing: landingCollection,
};
