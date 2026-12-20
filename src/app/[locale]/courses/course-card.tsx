'use client';

import { Badge, Card, Group, Text } from '@mantine/core';
import { Link } from '@/i18n/navigation';

type Props = {
  slug: string;
  title: string;
  summary: string;
  levelLabel: string;
  lessonsLabel: string;
};

// Client component so the whole card can be a client-side navigation link.
export function CourseCard({ slug, title, summary, levelLabel, lessonsLabel }: Props) {
  return (
    <Card withBorder padding="lg" component={Link} href={`/courses/${slug}`} aria-label={title}>
      <Group justify="space-between" mb="xs" wrap="nowrap">
        <Text fw={600}>{title}</Text>
        <Badge variant="light">{levelLabel}</Badge>
      </Group>
      <Text size="sm" c="dimmed">
        {summary}
      </Text>
      <Text size="sm" mt="sm">
        {lessonsLabel}
      </Text>
    </Card>
  );
}
