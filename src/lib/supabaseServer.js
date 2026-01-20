// "use server"; 
// import { createClient } from '@supabase/supabase-js';


// export function getSupabaseServer() {
//   if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
//     throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing!');
//   }

//   return createClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL,
//     process.env.SUPABASE_SERVICE_ROLE_KEY
//   );
// }


import { createClient } from "@supabase/supabase-js";

// server-only function
export async function getSupabaseServer() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase keys missing in env!");
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}
