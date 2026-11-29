import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const STORAGE_KEY = 'orbit-portfolio-theme';
const THEME_COLOR_HEX: Record<ThemeMode, string> = {
  dark: '#0b1020',
  light: '#f7f3e9',
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isValidTheme(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light';
}

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (isValidTheme(attr)) {
      return attr;
    }
  }
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isValidTheme(stored)) {
        return stored;
      }
    } catch {
      // Fallback to dark theme if storage is inaccessible
    }
  }
  return 'dark';
}

function applyThemeToDocument(next: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (root.getAttribute('data-theme') !== next) {
    root.setAttribute('data-theme', next);
  }
  const metaThemeColor = document.querySelector('meta#orbit-theme-color');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', THEME_COLOR_HEX[next]);
  }
}

function persistTheme(next: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(STORAGE_KEY) !== next) {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  } catch {
    // Ignore storage write errors in restricted browsing contexts
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const themeRef = useRef<ThemeMode>(theme);

  // Synchronous pre-paint DOM sync guarantees CSS variables and React inline styles
  // never diverge by even a single frame.
  useLayoutEffect(() => {
    themeRef.current = theme;
    applyThemeToDocument(theme);
  }, [theme]);

  const setTheme = useCallback((next: ThemeMode) => {
    if (!isValidTheme(next) || themeRef.current === next) return;
    themeRef.current = next;
    applyThemeToDocument(next);
    persistTheme(next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = themeRef.current === 'dark' ? 'light' : 'dark';
    themeRef.current = next;
    applyThemeToDocument(next);
    persistTheme(next);
    setThemeState(next);
  }, []);

  const contextValue = useMemo(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
