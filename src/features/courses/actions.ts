'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { addCourse, getCourse, setLessonDone, DEMO_USER } from '@/server/data';
import { NewCourseSchema, type NewCourse } from './schemas';

export async function toggleLesson(lessonId: string, done: boolean): Promise<void> {
  // Real app: const session = await verifySession(); and use session.userId.
  // Server Actions are public endpoints, so inputs are validated here too.
  const input = z.object({ lessonId: z.string().min(1), done: z.boolean() }).parse({ lessonId, done });
  await setLessonDone(DEMO_USER, input.lessonId, input.done);
  revalidatePath('/[locale]/courses/[slug]', 'page');
  revalidatePath('/[locale]/dashboard', 'page');
}

export type CreateCourseState = {
  ok?: boolean;
  message?: string;
  errors?: Partial<Record<keyof NewCourse, string[]>>;
  // React 19 resets a form after its action runs. Sending the submitted values back
  // lets the form show them again, so a single invalid field doesn't wipe the rest.
  values?: Partial<Record<keyof NewCourse, string>>;
};

export async function createCourse(_prev: CreateCourseState, formData: FormData): Promise<CreateCourseState> {
  // Real app: verify the session AND the admin role here, not only in the UI.
  const raw = Object.fromEntries(formData);
  const values = Object.fromEntries(
    Object.entries(raw).filter(([, v]) => typeof v === 'string'),
  ) as CreateCourseState['values'];

  const parsed = NewCourseSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const { slug, titleAr, titleEn, summaryAr, summaryEn, level } = parsed.data;
  if (await getCourse(slug)) {
    return { errors: { slug: ['This slug is already used'] }, values };
  }

  await addCourse({
    slug,
    level,
    title: { ar: titleAr, en: titleEn },
    summary: { ar: summaryAr, en: summaryEn },
  });
  revalidatePath('/[locale]/courses', 'page');
  return { ok: true, message: `Course "${titleEn}" created` };
}
