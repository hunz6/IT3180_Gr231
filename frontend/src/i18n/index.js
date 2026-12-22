// @ts-check
// Mới dịch khung trang, trang chủ và các trang đăng nhập/đăng ký
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import vi from './locales/vi.json';

export const LANG_KEY = 'tutorhub-lang';
export const LANGUAGES = ['vi', 'en'];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { vi: { translation: vi }, en: { translation: en } },
    fallbackLng: 'vi',
    supportedLngs: LANGUAGES,
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: { order: ['localStorage', 'navigator'], lookupLocalStorage: LANG_KEY, caches: ['localStorage'] },
    returnNull: false,
  });

/** @param {string | undefined} lng */
const syncHtmlLang = (lng) => document.documentElement.setAttribute('lang', (lng || 'vi').slice(0, 2));
syncHtmlLang(i18n.resolvedLanguage);
i18n.on('languageChanged', syncHtmlLang);

export default i18n;
