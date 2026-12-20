import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
// Self-hosted fonts from npm: no request to Google at build or run time.
import '@fontsource-variable/alexandria';
import '@fontsource-variable/inter';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ColorSchemeScript, Container, Group, Text, mantineHtmlProps } from '@mantine/core';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { NavLink } from './nav-link';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: { default: 'Darrebni Academy', template: '%s | Darrebni Academy' },
  description: 'Practice project: a bilingual training platform on Next.js and Mantine',
};

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations('Nav');
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const other = locale === 'ar' ? 'en' : 'ar';

  return (
    <html lang={locale} dir={dir} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <NextIntlClientProvider>
          <Providers dir={dir}>
            <Container size="lg" py="md">
              <Group component="nav" gap="lg" mb="xl" aria-label="Main">
                <Text fw={700} c="teal">
                  {t('brand')}
                </Text>
                <NavLink href="/courses">{t('courses')}</NavLink>
                <NavLink href="/dashboard">{t('dashboard')}</NavLink>
                <NavLink href="/admin/courses/new">{t('admin')}</NavLink>
                <NavLink href="/courses" locale={other} ms="auto">
                  {t('switch')}
                </NavLink>
              </Group>
              <main>{children}</main>
            </Container>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
