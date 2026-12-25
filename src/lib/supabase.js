/**
 * Eventora Database Helper
 * ------------------------
 * Right now, Eventora works out-of-the-box in "Local Demo Mode" using your browser's
 * localStorage — so you can click around, register for events, create college fests,
 * plan family celebrations, and submit sponsorship proposals with ZERO setup!
 *
 * When you're ready to connect a real Supabase backend (Phase 1+ of the PDF):
 * 1. Run `npm install @supabase/supabase-js`
 * 2. Create a `.env` file based on `.env.example`
 * 3. Uncomment the client setup below and replace localStorage calls in EventoraContext.jsx
 */

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const supabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
};
