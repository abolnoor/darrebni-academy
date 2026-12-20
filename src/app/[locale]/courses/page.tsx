import type { Metadata } from 'next';
import { Button, Group, SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { listCourses } from '@/server/data';
import { CourseCard } from './course-card';

export async function generateMetadata({ params }: PageProps<'/[locale]/courses'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Courses' });
  return { title: t('title') };
}

export default async function CoursesPage({ params, searchParams }: PageProps<'/[locale]/courses'>) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const sp = await searchParams;
  const q = typeof sp.q === 'string' ? sp.q : '';
  setRequestLocale(locale);

  const t = await getTranslations('Courses');
  const courses = await listCourses(q);

  return (
    <Stack>
      <Title order={1}>{t('title')}</Title>

      {/* A plain GET form: search works with no client JavaScript and lives in the URL (?q=). */}
      <form method="get" role="search">
        <Group align="flex-end">
          <TextInput
            name="q"
            type="search"
            defaultValue={q}
            label={t('search')}
            dir="auto"
            style={{ flex: 1 }}
          />
          <Button type="submit">{t('searchButton')}</Button>
        </Group>
      </form>

      {courses.length === 0 ? (
        <Text c="dimmed">{t('empty')}</Text>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
          {courses.map(c => (
            <CourseCard
              key={c.id}
              slug={c.slug}
              title={c.title[locale]}
              summary={c.summary[locale]}
              levelLabel={t(c.level)}
              lessonsLabel={t('lessons', { count: c.lessons.length })}
            />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
}
