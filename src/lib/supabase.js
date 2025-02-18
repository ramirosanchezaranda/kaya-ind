import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a function to initialize Supabase client
function initSupabase() {
  if (!supabaseUrl || !supabaseKey) {
    console.warn('Supabase environment variables are not set.');
    return createMockSupabaseClient();
  }
  
  return createClient(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true
    }
  });
}

// Create a mock Supabase client for development/testing
function createMockSupabaseClient() {
  // Mock data for different tables
  const mockData = {
    productos: [
      { 
        id: 1, 
        nombre: 'Producto de Ejemplo', 
        imagen: '/ejemplo.jpg', 
        price: 100, 
        categoria: 'Categoría de Ejemplo' 
      }
    ],
    users: [
      {
        id: 1,
        name: 'Example User',
        email: 'user@example.com'
      }
    ]
  };

  return {
    auth: {
      signUp: () => {
        console.warn('Supabase not configured. Using mock client.');
        return Promise.resolve({ data: null, error: new Error('Supabase not configured') });
      },
      signIn: () => {
        console.warn('Supabase not configured. Using mock client.');
        return Promise.resolve({ data: null, error: new Error('Supabase not configured') });
      },
    },
    from: (table) => {
      // Use the table parameter to select appropriate mock data
      const tableData = mockData[table] || [];

      // Create a query object that returns a Promise-like object
      const createQueryObject = (data) => {
        const queryObject = {
          // Simulate a Promise-like object
          then: (callback) => {
            return Promise.resolve({
              data: data,
              error: null,
              status: 200,
              statusText: 'OK'
            }).then(callback);
          },
          
          // Provide a data method to retrieve results
          data: async () => data,

          // Chainable limit method
          limit: (value) => {
            const limitedData = data.slice(0, value);
            return createQueryObject(limitedData);
          }
        };

        return queryObject;
      };

      return {
        select: () => {
          return createQueryObject(tableData);
        },
        insert: (data) => ({
          then: (callback) => {
            return Promise.resolve({
              data: data,
              error: null,
              status: 201,
              statusText: 'Created'
            }).then(callback);
          }
        })
      };
    }
  };
}

const supabase = initSupabase();

export default supabase;