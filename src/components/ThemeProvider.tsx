'use client';

import { useState, useEffect, useSyncExternalStore, useCallback, ReactNode } from 'react';
import { ThemeContext, ThemeMode } from '@/lib/store';

function getSnapshot() {
  return localStorage.getItem('display-theme') as ThemeMode | null;
}

function getServerSnapshot(): ThemeMode | null {
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [theme, setTheme] = useState<ThemeMode>(stored ?? 'dark');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('display-theme', theme);
  }, [theme, hydrated]);

  useEffect(() => {
    if (stored && stored !== theme) {
      setTheme(stored);
    }
  }, [stored, theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  if (!hydrated) {
    return <div className="dark">{children}</div>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
