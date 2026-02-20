import { defineCollection, z } from 'astro:content';

const editions = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    audience: z.string(),
    language: z.string(),
    order: z.number().int(),
    featured: z.boolean().default(false),
    coverImage: z.string().optional()
  })
});

const books = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    editionSlug: z.string(),
    audience: z.string(),
    language: z.string(),
    status: z.enum(['coming-soon', 'available']),
    releaseDate: z.coerce.date(),
    tagline: z.string(),
    description: z.string(),
    outcomes: z.array(z.string()).min(1),
    formats: z.array(z.string()).min(1),
    samplePdfUrl: z.string().url().optional(),
    buyLinks: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url()
        })
      )
      .optional(),
    coverImage: z.string().optional(),
    featured: z.boolean().default(false)
  })
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()),
    editionSlug: z.string().optional(),
    readingTime: z.string().optional(),
    draft: z.boolean().default(false)
  })
});

export const collections = { editions, books, blog };
