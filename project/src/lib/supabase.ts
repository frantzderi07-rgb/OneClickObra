import { createClient } from '@supabase/supabase-js';

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

const hasValidProjectUrl =
  /^https:\/\/[^/]+$/i.test(rawSupabaseUrl) &&
  rawSupabaseUrl.toLowerCase() !== 'https://supabase.co';

const hasValidAnonKey =
  rawSupabaseAnonKey.length > 20 &&
  rawSupabaseAnonKey !== 'placeholder-anon-key';

export const isSupabaseConfigured = hasValidProjectUrl && hasValidAnonKey;

const supabaseUrl = hasValidProjectUrl ? rawSupabaseUrl : 'https://placeholder.supabase.co';
const supabaseAnonKey = hasValidAnonKey ? rawSupabaseAnonKey : 'placeholder-anon-key';

export const whatsappAssistantNumber = (import.meta.env.VITE_WHATSAPP_ASSISTANT_NUMBER ?? '').trim();

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
