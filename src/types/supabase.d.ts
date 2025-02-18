import { SupabaseClient } from '@supabase/supabase-js';

declare module 'react' {
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    // Add any custom attributes here if needed
  }
}

declare global {
  type TypedSupabaseClient = SupabaseClient;
  
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_SUPABASE_URL: string;
      NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    }
  }

  // Supabase-like response type
  type SupabaseResponse<T> = {
    data: T | null;
    error: Error | null;
    status: number;
    statusText: string;
  };

  // Generic type for database tables with a base structure
  type TableSchema = {
    id: number;
    [key: string]: unknown;
  };

  // Mock Supabase client interface
  interface MockSupabaseClient {
    from<T extends TableSchema = TableSchema>(table: string): {
      select(): {
        limit(value: number): {
          then(callback: (result: SupabaseResponse<T[]>) => Promise<SupabaseResponse<T[]>> | SupabaseResponse<T[]>): Promise<SupabaseResponse<T[]>>;
          data(): Promise<T[]>;
        };
        then(callback: (result: SupabaseResponse<T[]>) => Promise<SupabaseResponse<T[]>> | SupabaseResponse<T[]>): Promise<SupabaseResponse<T[]>>;
        data(): Promise<T[]>;
      };
      insert(data: Partial<T>): {
        then(callback: (result: SupabaseResponse<T>) => Promise<SupabaseResponse<T>> | SupabaseResponse<T>): Promise<SupabaseResponse<T>>;
      };
    };
  }
}

export {};