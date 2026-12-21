import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tratamientos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tratamientos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    imagen: z.string().optional().default(''),
    duracion: z.string().optional().default(''),
    precio: z.string().optional().default(''),
    destacado: z.boolean().optional().default(false),
    orden: z.number().optional().default(100),
  }),
});

export const collections = { tratamientos };
