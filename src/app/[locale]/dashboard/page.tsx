import type { Metadata } from 'next';
import { Card, Group, RingProgress, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { courseProgress } from '@/features/courses/progress';
import { DEMO_USER, getCompleted, listCourses } from '@/server/data';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function DashboardPage({ params }: PageProps<'/[locale]/dashboard'>) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const [courses, completed, t, tc, format] = await Promise.all([
    listCourses(),
    getCompleted(DEMO_USER),
    getTranslations('Dashboard'),
    getTranslations('Courses'),
    getFormatter(),
  ]);

  return (
    <Stack>
      <Title order={1}>{t('title')}</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        {courses.map(c => {
          const p = courseProgress(
            c.lessons.map(l => l.id),
            completed,
          );
          return (
            <Card key={c.id} withBorder>
              <Group wrap="nowrap">
                <RingProgress
                  size={72}
                  thickness={7}
                  sections={[{ value: p.percent, color: 'teal' }]}
                  label={
                    <Text ta="center" size="xs">
                      {format.number(p.percent / 100, { style: 'percent' })}
                    </Text>
                  }
                />
                <div>
                  <Title order={2} size="h4">
                    {c.title[locale]}
                  </Title>
                  <Text size="sm" c="dimmed">
                    {tc('progress', { done: p.done, total: p.total })}
                  </Text>
                </div>
              </Group>
            </Card>
          );
        })}
      </SimpleGrid>
    </Stack>
  );
}
