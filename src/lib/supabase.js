import { createClient } from '@supabase/supabase-js';

// Vite hanya meneruskan variabel berawalan VITE_ ke browser.
// Tanpa prefix itu, nilainya undefined di sisi klien.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Anon key memang terlihat di browser — itu bukan kebocoran.
// Yang melindungi data adalah Row Level Security di database.
// Yang tidak boleh pernah ada di frontend: service_role key.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
