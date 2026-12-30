import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Optional fields have defaults so that an empty box in the CMS never breaks the build.
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    label: z.string().default(''),
    summary: z.string().default(''),
    detail: z.string().default(''),
    icon: z.string().default('management'),
    image: z.string().default(''),
    highlight: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    category: z.string().default(''),
    readTime: z.number().default(3),
    date: z.coerce.date(),
    image: z.string().default(''),
    summary: z.string().default(''),
  }),
});

export const collections = { services, insights };
