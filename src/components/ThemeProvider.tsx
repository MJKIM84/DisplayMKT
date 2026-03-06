'use client';

import { useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { ThemeContext, ThemeMode } from '@/lib/store';

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const hydrated = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem('display-theme') as ThemeMode | null;
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (hydrated.current) {
      localStorage.setItem('display-theme', theme);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
