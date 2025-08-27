import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
    // A list of all messages that are supported
    locales: ['en', 'de'],

    // Used when no locale matches
    defaultLocale: 'en'
});
