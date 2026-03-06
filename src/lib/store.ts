'use client';

import { createContext, useContext } from 'react';

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  type: string;
  createdAt: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'admin';
  message: string;
  createdAt: string;
}

export type ThemeMode = 'dark' | 'light';

export interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

// Categories for gallery
export const DISPLAY_CATEGORIES = [
  '소형 간판',
  '대형 옥외 디스플레이',
  '건물 외벽',
  '실내 디스플레이',
  '미디어 파사드',
  '투명 LED',
  '플렉시블 LED',
] as const;
