import { createClient } from '@supabase/supabase-js';

// Inline the Supabase project URL and public anon key to avoid runtime undefined
// resolution issues. These values are safe for frontend use (public anon key).
const SUPABASE_URL = 'https://lqdwkatkftqjbwxvglud.supabase.co';
const PUBLIC_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxxZHdrYXRrZnRxamJ3eHZnbHVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2OTU4NDUsImV4cCI6MjA4NTI3MTg0NX0.LU989B5NQPOUDtyXDNmzUsDM35Tn14JGho5qQFzaGas';


export const supabase = createClient(SUPABASE_URL, PUBLIC_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
