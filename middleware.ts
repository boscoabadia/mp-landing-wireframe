import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['es-AR', 'en'],

  // Used when no locale matches
  defaultLocale: 'es-AR'
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(es-AR|en)/:path*']
};
