'use client';

import { useOptimistic, useTransition } from 'react';
import { Checkbox } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { toggleLesson } from '@/features/courses/actions';

type Props = { lessonId: string; label: string; done: boolean };

export function LessonToggle({ lessonId, label, done }: Props) {
  // Shows the new value instantly; falls back to `done` (the server value) when the action ends.
  const [optimisticDone, setOptimisticDone] = useOptimistic(done);
  const [isPending, startTransition] = useTransition();

  return (
    <Checkbox
      label={label}
      checked={optimisticDone}
      aria-busy={isPending}
      onChange={e => {
        const next = e.currentTarget.checked;
        startTransition(async () => {
          setOptimisticDone(next);
          try {
            await toggleLesson(lessonId, next); // saves and revalidates the page
          } catch {
            notifications.show({ color: 'red', message: 'Could not save. Please try again.' });
          }
        });
      }}
    />
  );
}
