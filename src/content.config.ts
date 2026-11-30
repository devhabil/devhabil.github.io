import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const httpUrlSchema = z
  .string()
  .url()
  .refine((value) => /^https?:\/\//i.test(value), {
    message: 'URL must use http:// or https:// protocol',
  });

const localOrHttpsImageSchema = z
  .string()
  .refine(
    (value) => (value.startsWith('/') && !value.startsWith('//')) || /^https:\/\//i.test(value),
    {
      message: 'Image path must be a root-relative path or https:// URL',
    }
  );

const singleSegmentSlugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must be a single lowercase kebab-case segment',
  });

const projects = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    tier: z.enum(['featured', 'additional']).default('additional'),
    projectType: z.string().optional(),
    statusBadge: z.string().optional(),
    techStack: z.array(z.string()),
    keyFeatures: z.array(z.string()),
    heroImage: localOrHttpsImageSchema.optional(),
    heroImageAlt: z.string().default('Project illustration'),
    github_link: httpUrlSchema,
    liveUrl: httpUrlSchema.optional(),
    order: z.number().default(99),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    lang: z.enum(['en', 'id']),
    translationKey: z.string().optional(),
    slug: singleSegmentSlugSchema.optional(),
    draft: z.boolean().default(true),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    readingTimeMinutes: z.number().int().positive().optional(),
  }),
});

export const collections = { projects, articles };
