import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Progress, Stack, Text, Title } from '@mantine/core';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { courseProgress } from '@/features/courses/progress';
import { DEMO_USER, getCompleted, getCourse, listCourses } from '@/server/data';
import { LessonToggle } from './lesson-toggle';
import { Quiz } from './quiz';

export async function generateStaticParams() {
  const courses = await listCourses();
  return routing.locales.flatMap(locale => courses.map(c => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/courses/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const course = await getCourse(slug);
  if (!course) return {};
  const l = locale as Locale;
  return {
    title: course.title[l],
    description: course.summary[l],
    alternates: { languages: { ar: `/ar/courses/${slug}`, en: `/en/courses/${slug}` } },
  };
}

export default async function CoursePage({ params }: PageProps<'/[locale]/courses/[slug]'>) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  // Independent requests start together instead of one after another.
  const [course, completed, t] = await Promise.all([
    getCourse(slug),
    getCompleted(DEMO_USER),
    getTranslations('Courses'),
  ]);
  if (!course) notFound();

  const { done, total, percent } = courseProgress(
    course.lessons.map(l => l.id),
    completed,
  );
  const progressLabel = t('progress', { done, total });

  return (
    <Stack>
      <Title order={1}>{course.title[locale]}</Title>
      <Text c="dimmed">{course.summary[locale]}</Text>

      <Text size="sm">{progressLabel}</Text>
      <Progress value={percent} aria-label={progressLabel} />

      <Title order={2} size="h3" mt="md">
        {t('lessonsTitle')}
      </Title>
      <Stack component="ul" gap="xs" p={0} m={0} style={{ listStyle: 'none' }}>
        {course.lessons.map(l => (
          <li key={l.id}>
            <LessonToggle lessonId={l.id} label={l.title[locale]} done={completed.has(l.id)} />
          </li>
        ))}
      </Stack>

      <Quiz />
    </Stack>
  );
}
