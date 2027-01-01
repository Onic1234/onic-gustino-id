export type Locale = (typeof locales)[number];

export const locales = ['en', 'de'] as const;
export const defaultLocale: Locale = 'en';

// Ubah ke `false` (atau set env NEXT_PUBLIC_MAINTENANCE_MODE=false) jika upgrade selesai
export const MAINTENANCE_MODE =
  process.env.NEXT_PUBLIC_MAINTENANCE_MODE !== undefined
    ? process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'
    : true;
