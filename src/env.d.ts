import type * as AstroTypes from '../.astro/types.d.ts';

// Extend the global environment with any custom types
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Add your environment variables here
      NEXT_PUBLIC_SUPABASE_URL?: string;
      SUPABASE_SERVICE_ROLE_KEY?: string;
      SENDGRID_API_KEY?: string;
    }
  }
}

// Export the types if needed
export type { AstroTypes };