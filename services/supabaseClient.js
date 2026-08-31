import { createClient } from '@supabase/supabase-js';
import { SUPABASE_CONFIG } from '../constants/config';

export const supabase = createClient(
  SUPABASE_CONFIG.SUPABASE_URL,
  SUPABASE_CONFIG.SUPABASE_ANON_KEY
);
