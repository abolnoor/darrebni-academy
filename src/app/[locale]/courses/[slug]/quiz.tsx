'use client';

import { useState } from 'react';
import { Button, Card, Group, Radio, Stack, Text, Title } from '@mantine/core';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type Question = { id: string; text: Localized; options: Localized[]; answer: number };

// Demo only: in a real exam, questions come from the server and scoring happens there,
// so the correct answers never reach the browser.
export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: { ar: 'أي خطاف يخزّن الحالة المحلية؟', en: 'Which hook stores local state?' },
    options: [
      { ar: 'useEffect', en: 'useEffect' },
      { ar: 'useState', en: 'useState' },
      { ar: 'useRef', en: 'useRef' },
    ],
    answer: 1,
  },
  {
    id: 'q2',
    text: { ar: 'بماذا يساعد المفتاح (key) رياكت؟', en: 'What does a key help React do?' },
    options: [
      { ar: 'تنسيق العناصر', en: 'Style items' },
      { ar: 'مطابقة عناصر القائمة بين مرات العرض', en: 'Match list items between renders' },
      { ar: 'جلب البيانات', en: 'Fetch data' },
    ],
    answer: 1,
  },
  {
    id: 'q3',
    text: { ar: 'أين تعمل شيفرة مكوّن الخادم؟', en: "Where does a Server Component's code run?" },
    options: [
      { ar: 'على الخادم فقط', en: 'Only on the server' },
      { ar: 'في المتصفح فقط', en: 'Only in the browser' },
      { ar: 'في الاثنين', en: 'Both' },
    ],
    answer: 0,
  },
];

// A discriminated union: "done" always has a score, "answering" always has an index.
type QuizState = { step: 'answering'; index: number; answers: number[] } | { step: 'done'; score: number };

export function Quiz() {
  const t = useTranslations('Quiz');
  const locale = useLocale() as Locale;
  const [state, setState] = useState<QuizState>({ step: 'answering', index: 0, answers: [] });
  const [choice, setChoice] = useState<string | null>(null);
  const total = QUESTIONS.length;

  if (state.step === 'done') {
    return (
      <Card withBorder role="status">
        <Title order={3}>{t('score', { score: state.score, total })}</Title>
        <Group mt="md">
          <Button onClick={() => setState({ step: 'answering', index: 0, answers: [] })}>{t('retry')}</Button>
        </Group>
      </Card>
    );
  }

  const q = QUESTIONS[state.index];
  const isLast = state.index === total - 1;

  function next() {
    if (choice === null || state.step !== 'answering') return;
    const answers = [...state.answers, Number(choice)];
    setChoice(null);
    if (isLast) {
      const score = answers.filter((a, i) => a === QUESTIONS[i].answer).length;
      setState({ step: 'done', score });
    } else {
      setState({ step: 'answering', index: state.index + 1, answers });
    }
  }

  return (
    <Card withBorder component="section" aria-label={t('title')}>
      <Stack>
        <Text size="sm" c="dimmed">
          {t('question', { current: state.index + 1, total })}
        </Text>
        <Radio.Group value={choice} onChange={setChoice} label={q.text[locale]}>
          <Stack mt="xs">
            {q.options.map((opt, i) => (
              <Radio key={opt.en} value={String(i)} label={opt[locale]} />
            ))}
          </Stack>
        </Radio.Group>
        <Group justify="flex-end">
          <Button onClick={next} disabled={choice === null}>
            {isLast ? t('finish') : t('next')}
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}
