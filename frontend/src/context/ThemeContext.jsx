// @ts-check
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// index.html cũng đọc key này để không bị nháy trắng khi tải trang
export const THEME_KEY = 'tutorhub-theme';

/**
 * @typedef {'light' | 'dark' | 'system'} ThemeChoice
 * @typedef {{ choice: ThemeChoice, theme: 'light' | 'dark', setChoice: (v: ThemeChoice) => void, toggle: () => void }} ThemeContextValue
 */

const ThemeContext = createContext(/** @type {ThemeContextValue | null} */ (null));
const media = () => window.matchMedia('(prefers-color-scheme: dark)');

/** @returns {ThemeChoice} */
function readChoice() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

// choice là lựa chọn của người dùng (có thể là system), theme là màu đang hiện
/** @param {{ children: import('react').ReactNode }} props */
export function ThemeProvider({ children }) {
  const [choice, setChoiceState] = useState(readChoice);
  const [systemDark, setSystemDark] = useState(() => media().matches);
  /** @type {'light' | 'dark'} */
  const theme = choice === 'system' ? (systemDark ? 'dark' : 'light') : choice;

  useEffect(() => {
    const m = media();
    /** @param {MediaQueryListEvent} e */
    const on = (e) => setSystemDark(e.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0e131d' : '#fcfdff');
  }, [theme]);

  const setChoice = useCallback(
    /** @param {ThemeChoice} v */ (v) => {
      setChoiceState(v);
      try {
        if (v === 'system') localStorage.removeItem(THEME_KEY);
        else localStorage.setItem(THEME_KEY, v);
      } catch {
        /* localStorage bị chặn */
      }
    },
    [],
  );

  const value = useMemo(
    () => ({ choice, theme, setChoice, toggle: () => setChoice(theme === 'dark' ? 'light' : 'dark') }),
    [choice, theme, setChoice],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** @returns {ThemeContextValue} */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme phải nằm trong ThemeProvider');
  return ctx;
}
