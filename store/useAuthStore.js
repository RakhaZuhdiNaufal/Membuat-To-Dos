import { create } from 'zustand';
import { useTodoStore } from './useTodoStore';

const AUTH_STORAGE_KEY = '@todos_auth_user_v2';

const loadSavedUser = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Auth load error:', e);
  }
  return null;
};

const saveUser = (user) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      if (user) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
  } catch (e) {
    console.warn('Auth save error:', e);
  }
};

const initialUser = loadSavedUser();

export const useAuthStore = create((set) => ({
  user: initialUser,
  isAuthenticated: false,

  login: (email, password) => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      return { success: false, error: 'Please enter both email and password.' };
    }

    const nameFromEmail = trimmedEmail.split('@')[0];
    const formattedName = nameFromEmail ? nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1) : 'Alex';

    const userObj = {
      name: formattedName,
      email: trimmedEmail,
    };

    saveUser(userObj);
    useTodoStore.setState({ userName: formattedName });

    set({
      user: userObj,
      isAuthenticated: true,
    });

    return { success: true };
  },

  register: (name, email, password) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      return { success: false, error: 'Please fill in all fields.' };
    }

    if (password.length < 4) {
      return { success: false, error: 'Password must be at least 4 characters.' };
    }

    const userObj = {
      name: trimmedName,
      email: trimmedEmail,
    };

    saveUser(userObj);
    useTodoStore.setState({ userName: trimmedName });

    set({
      user: userObj,
      isAuthenticated: false,
    });

    return { success: true };
  },

  logout: () => {
    saveUser(null);
    set({
      user: null,
      isAuthenticated: false,
    });
  },
}));
