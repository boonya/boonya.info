import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';

const HrefSchema = z
  .string()
  .startsWith('/')
  .transform((v) => v.replace(/^\//, ''));

const ArticleSchema = z.object({
  layout: z.enum(['post']).optional().default('post'),
  lang: z.enum(['uk' /** , 'ru', 'en'**/]).optional().default('uk'),
  draft: z.boolean().optional().default(false),
  title: z
    .string()
    .trim()
    .nonempty({error: 'Title is required.'})
    .max(60, {error: 'Title must be 60 characters or less.'}),
  description: z
    .string()
    .nonempty({error: 'Description is required.'})
    .max(160, {error: 'Description must be 160 characters or less.'}),
  keywords: z.string().trim().array().optional(),
  author: z.string().trim().optional(),
  createdAt: z.date(),
  updatedAt: z
    .union([z.date(), z.date().array()])
    .optional()
    .transform((v) => [v].flat().filter(Boolean)),
  permalink: HrefSchema,
  redirect_from: z
    .union([HrefSchema, HrefSchema.array()])
    .optional()
    .transform((v) => [v].flat().filter(Boolean)),
});

const articles = defineCollection({
  loader: glob({pattern: '**/*.md', base: './articles'}),
  schema: ArticleSchema,
});

export const collections = {articles};
