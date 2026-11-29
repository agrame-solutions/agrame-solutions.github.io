import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    annee: z.string(),
    puissance: z.string(),
    typologie: z.string(),
    resume: z.string(),
    ordre: z.number().int(),
    metrics: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .min(2)
      .max(3),
  }),
});

export const collections = { projets };

