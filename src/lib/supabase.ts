// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  console.warn('Supabase credentials missing. The app will run in "Demo Mode" using local data. To enable the database, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to the Secrets panel.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

// Health check to verify connection
export const checkSupabaseConnection = async () => {
  try {
    const { error } = await supabase.from('courses').select('id').limit(1);
    if (error) {
      if (error.message.includes('authentication failed')) {
        console.error('Database authentication failed. Please reset your database password in Settings > Database.');
      }
      return { success: false, message: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message };
  }
};
