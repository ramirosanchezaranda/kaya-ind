import { createClient } from '@supabase/supabase-js';

// Memoize the Supabase client to prevent multiple initializations
let supabaseInstance = null;

export function initSupabase() {
  // Only attempt to create client if not already created and env vars exist
  if (supabaseInstance) return supabaseInstance;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // If environment variables are not set, return a mock client
  if (!supabaseUrl || !supabaseKey) {
    console.warn('Supabase environment variables are missing');
    return {
      from: () => ({
        select: () => ({ 
          eq: () => ({ 
            single: () => ({ data: null, error: new Error('No Supabase client') }) 
          }) 
        })
      })
    };
  }

  try {
    supabaseInstance = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true
      }
    });

    return supabaseInstance;
  } catch (error) {
    console.error('Failed to initialize Supabase:', error);
    // Return a mock client to prevent complete failure
    return {
      from: () => ({
        select: () => ({ 
          eq: () => ({ 
            single: () => ({ data: null, error: new Error('Supabase initialization failed') }) 
          }) 
        })
      })
    };
  }
}

export default initSupabase();
