import { SimpleGrid, Skeleton, Stack } from '@mantine/core';

export default function Loading() {
  return (
    <Stack>
      <Skeleton h={36} w={200} />
      <Skeleton h={60} />
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} h={140} radius="md" />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
