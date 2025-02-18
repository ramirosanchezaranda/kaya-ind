import { Database } from './database.types'; // If you have generated types
import { SupabaseClient } from '@supabase/supabase-js';

declare module 'react' {
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    // Add any custom attributes here if needed
  }
}

declare global {
  type TypedSupabaseClient = SupabaseClient<Database>;
}

export {};