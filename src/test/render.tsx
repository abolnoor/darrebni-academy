import { render } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { NextIntlClientProvider } from 'next-intl';
import ar from '../../messages/ar.json';
import en from '../../messages/en.json';
import { theme } from '@/theme';

const messages = { ar, en };

// Wrap components in the same providers the app uses (English by default).
export function renderWithProviders(ui: React.ReactElement, locale: 'ar' | 'en' = 'en') {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      <MantineProvider theme={theme}>{ui}</MantineProvider>
    </NextIntlClientProvider>,
  );
}
