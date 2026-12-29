import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    readTime: z.string(),
    updatedDate: z.string(),
    heroImage: z.string(),
    keyTakeaways: z.array(z.string()),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
    relatedHref: z.string().optional(),
    relatedLabel: z.string().optional(),
  }),
});

export const collections = { guides };
