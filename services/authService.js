import { useAuthStore } from '../store/useAuthStore';
import { supabase } from './supabaseClient';

export const authService = {
  async login(email, password) {
    if (supabase) {
      try {
        await supabase.auth.signInWithPassword({
          email,
          password,
        });
      } catch (err) {
        console.warn('Supabase auth catch error:', err.message);
      }
    }
    return useAuthStore.getState().login(email, password);
  },

  async register(name, email, password) {
    if (supabase) {
      try {
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
          },
        });
      } catch (err) {
        console.warn('Supabase auth catch error:', err.message);
      }
    }
    return useAuthStore.getState().register(name, email, password);
  },

  async logout() {
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Supabase auth signOut error:', err.message);
      }
    }
    return useAuthStore.getState().logout();
  },

  getCurrentUser() {
    return useAuthStore.getState().user;
  },
};
