import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${dir}` });

const guides = defineCollection({
  loader: md('guides'),
  schema: z.strictObject({ title: z.string(), summary: z.string(), order: z.number() }),
});

const events = defineCollection({
  loader: md('events'),
  schema: z.strictObject({
    title: z.string(),
    zh: z.string().optional(),
    acts: z.array(z.number().int().min(1).max(3)).min(1),
    condition: z.string().optional(),
    options: z.array(z.strictObject({ name: z.string(), effect: z.string() })).min(1),
    advice: z.string(),
    wiki: z.string(),
  }),
});

const enemies = defineCollection({
  loader: md('enemies'),
  schema: z.strictObject({
    title: z.string(),
    zh: z.string().optional(),
    kind: z.enum(['elite', 'boss']),
    act: z.number().int().min(1).max(4),
    hp: z.array(z.strictObject({ name: z.string(), base: z.string(), high: z.string() })).min(1),
    traits: z.array(z.string()).default([]),
    moves: z.array(z.strictObject({ name: z.string(), effect: z.string(), by: z.string().optional() })).min(1),
    pattern: z.string(),
    advice: z.string(),
    wiki: z.string(),
  }),
});

export const collections = { guides, events, enemies };
