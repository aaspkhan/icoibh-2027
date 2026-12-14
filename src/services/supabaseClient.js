// ---------------------------------------------------------------------------
// Supabase placeholder – the site currently runs fully from src/data/.
//
// When you are ready to add the backend:
//   1. npm install @supabase/supabase-js
//   2. Create a .env file in the project root (see .env.example):
//        VITE_SUPABASE_URL=https://<your-project>.supabase.co
//        VITE_SUPABASE_ANON_KEY=<your-anon-key>
//   3. Replace the export below with:
//
//        import { createClient } from "@supabase/supabase-js";
//        export const supabase = createClient(
//          import.meta.env.VITE_SUPABASE_URL,
//          import.meta.env.VITE_SUPABASE_ANON_KEY
//        );
//
//   4. Read/write data in src/services/*.js and import those functions in pages.
// ---------------------------------------------------------------------------

export const supabase = null;

export const isSupabaseConfigured = () =>
  Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
