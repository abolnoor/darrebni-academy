import { z } from 'zod';

export const LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

export const NewCourseSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, 'At least 3 characters')
    .regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and dashes'),
  titleAr: z.string().trim().min(3, 'At least 3 characters'),
  titleEn: z.string().trim().min(3, 'At least 3 characters'),
  summaryAr: z.string().trim().min(10, 'At least 10 characters'),
  summaryEn: z.string().trim().min(10, 'At least 10 characters'),
  level: z.enum(LEVELS),
});

export type NewCourse = z.infer<typeof NewCourseSchema>;
