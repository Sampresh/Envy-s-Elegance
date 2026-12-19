import { z } from 'zod';

export const SERVICES = [
  'Brand & UI Design',
  'Website Development',
  'App Development',
  'Shopify Store',
  'WordPress Site',
  'Social Media Management',
  'Ads & Campaigns',
  'SEO',
];
export const BUDGETS = ['Under NPR 50k', 'NPR 50k – 1.5L', 'NPR 1.5L – 5L', 'NPR 5L+', 'Not sure yet'];
export const STATUSES = ['NEW', 'CONTACTED', 'QUALIFIED', 'WON', 'LOST', 'SPAM'];

// single-line fields end up in email headers and logs: no control characters (newlines etc.)
const CONTROL = /[\u0000-\u001f\u007f]/;
const line = (max) => z.string().trim().max(max).refine((v) => !CONTROL.test(v), 'Contains invalid characters');
const optional = (max) => line(max).optional().transform((v) => v || undefined);

export const createLeadSchema = z.object({
  name: line(120).pipe(z.string().min(2, 'Tell us your name')),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  phone: optional(40),
  company: optional(160),
  services: z.array(z.enum(SERVICES)).max(SERVICES.length).default([]),
  budget: z.enum(BUDGETS).optional(),
  message: z.string().trim().min(10, 'A sentence or two about the project, please').max(5000),
  source: optional(200),
  // honeypot: real people never see or fill this
  website: z.string().max(200).optional(),
});

export const listLeadsSchema = z.object({
  status: z.enum(STATUSES).optional(),
  q: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const updateLeadSchema = z
  .object({
    status: z.enum(STATUSES).optional(),
    notes: z.string().max(5000).nullable().optional(),
  })
  .refine((v) => v.status !== undefined || v.notes !== undefined, 'Nothing to update');

export const idParamSchema = z.object({ id: z.string().min(1).max(40) });
