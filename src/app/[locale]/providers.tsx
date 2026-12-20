'use client';

import { DirectionProvider, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { theme } from '@/theme';

export function Providers({ dir, children }: { dir: 'rtl' | 'ltr'; children: React.ReactNode }) {
  return (
    <DirectionProvider initialDirection={dir} detectDirection={false}>
      <MantineProvider theme={theme}>
        <Notifications />
        {children}
      </MantineProvider>
    </DirectionProvider>
  );
}
