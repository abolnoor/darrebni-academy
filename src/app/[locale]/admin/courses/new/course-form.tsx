'use client';

import { useActionState } from 'react';
import { Alert, Button, NativeSelect, Stack, Textarea, TextInput } from '@mantine/core';
import { createCourse, type CreateCourseState } from '@/features/courses/actions';
import { LEVELS } from '@/features/courses/schemas';

export function CourseForm() {
  const [state, formAction, isPending] = useActionState<CreateCourseState, FormData>(createCourse, {});
  type Field = keyof NonNullable<CreateCourseState['errors']>;
  const err = (field: Field) => state.errors?.[field]?.[0];
  // After a failed submit, show what the user typed (empty after a successful one).
  const val = (field: Field) => state.values?.[field] ?? '';

  return (
    <form action={formAction} noValidate>
      <Stack maw={560}>
        {state.ok && (
          <Alert color="teal" role="status">
            {state.message}
          </Alert>
        )}
        <TextInput
          name="slug"
          defaultValue={val('slug')}
          label="Slug"
          dir="ltr"
          required
          error={err('slug')}
        />
        <TextInput
          name="titleAr"
          defaultValue={val('titleAr')}
          label="العنوان (عربي)"
          dir="rtl"
          required
          error={err('titleAr')}
        />
        <TextInput
          name="titleEn"
          defaultValue={val('titleEn')}
          label="Title (English)"
          dir="ltr"
          required
          error={err('titleEn')}
        />
        <Textarea
          name="summaryAr"
          defaultValue={val('summaryAr')}
          label="الوصف (عربي)"
          dir="rtl"
          required
          error={err('summaryAr')}
        />
        <Textarea
          name="summaryEn"
          defaultValue={val('summaryEn')}
          label="Summary (English)"
          dir="ltr"
          required
          error={err('summaryEn')}
        />
        <NativeSelect
          name="level"
          label="Level"
          defaultValue={val('level') || 'beginner'}
          data={[...LEVELS]}
          error={err('level')}
        />
        <Button type="submit" loading={isPending}>
          Create course
        </Button>
      </Stack>
    </form>
  );
}
