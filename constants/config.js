export const SUPABASE_CONFIG = {
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://sxzisgxcrhtdufvkqsih.supabase.co',
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN4emlzZ3hjcmh0ZHVmdmtxc2loIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxMDY5MjgsImV4cCI6MjEwMzY4MjkyOH0.2aTzaX_Q0ZIChX54jMC-q6W20uOXRQJDfvhR0O-jWEc',
  TABLES: {
    TODOS: 'todos',
    PROFILES: 'profiles',
    NOTES: 'notes',
  },
};

export const APP_CONFIG = {
  APP_NAME: 'To-dos',
  APP_VERSION: '2.4.1',
  DEFAULT_USER_NAME: 'Alex',
};
