'use client';

import { Anchor, type AnchorProps } from '@mantine/core';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

// A Mantine Anchor rendered as a locale-aware Next.js link.
// Kept in a client file so the Link component isn't passed across the server boundary.
export function NavLink({
  href,
  locale,
  children,
  ...props
}: AnchorProps & { href: string; locale?: Locale; children: React.ReactNode }) {
  return (
    <Anchor component={Link} href={href} locale={locale} {...props}>
      {children}
    </Anchor>
  );
}
