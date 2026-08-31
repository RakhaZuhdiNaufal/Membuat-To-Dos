import { create } from 'zustand';

const THEME_STORAGE_KEY = '@todos_theme_preference_v1';

const loadSavedTheme = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Theme load error:', e);
  }
  return false;
};

const saveTheme = (isDark) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(isDark));
    }
  } catch (e) {
    console.warn('Theme save error:', e);
  }
};

export const useThemeStore = create((set) => ({
  isDark: loadSavedTheme(),
  toggleTheme: () =>
    set((state) => {
      const nextState = !state.isDark;
      saveTheme(nextState);
      return { isDark: nextState };
    }),
  setTheme: (isDark) => {
    saveTheme(isDark);
    set({ isDark });
  },
}));
