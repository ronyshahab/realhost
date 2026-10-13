
import {
  createContext,
  useContext,
  createSignal,
  createEffect,
  type ParentProps,
} from 'solid-js';
import type { Theme } from '../types';

interface ThemeContextType {
  theme: () => Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => Theme;
}

const ThemeContext = createContext<ThemeContextType>();

const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('rhc_theme');

    if (saved === 'light' || saved === 'dark') {
      return saved;
    }

    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;

    return prefersDark ? 'dark' : 'light';
  }

  return 'light';
};

export const ThemeProvider = (props: ParentProps) => {
  const [theme, setTheme] = createSignal<Theme>(getInitialTheme());

  createEffect(() => {
    const currentTheme = theme();

    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    const body = document.body;

    if (currentTheme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      root.style.colorScheme = 'light';
    }

    localStorage.setItem('rhc_theme', currentTheme);
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
      }}
    >
      {props.children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
