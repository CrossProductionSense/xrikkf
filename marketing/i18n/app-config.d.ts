// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type en from '../messages/en.json';
import type { locales } from './locales';

/** Typed message keys and locales for next-intl (v4 AppConfig augmentation). */
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof locales)[number];
    Messages: typeof en;
  }
}
