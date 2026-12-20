import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Detects the locale (cookie, then Accept-Language) and redirects "/" to "/ar" or "/en".
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next.js internals and files with an extension (favicon.ico, images).
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
