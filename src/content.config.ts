import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cuaderno = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/cuaderno' }),
  schema: z.object({
    title: z.string(),
    libro: z.string().optional(),
    autor: z.string().optional(),
    fecha: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { cuaderno };
