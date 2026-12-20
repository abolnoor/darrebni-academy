import type { Metadata } from 'next';
import { Title } from '@mantine/core';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CourseForm } from './course-form';

export const metadata: Metadata = { title: 'New course' };

export default async function NewCoursePage({ params }: PageProps<'/[locale]/admin/courses/new'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Admin');
  return (
    <>
      <Title order={1} mb="md">
        {t('title')}
      </Title>
      <CourseForm />
    </>
  );
}
