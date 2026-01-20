import { supabaseServer } from "./supabaseServer";

// Bu sadece örnek, NextAuth veya Clerk ile değiştir
export function useUser() {
  // server-side user fetch edilebilir
  return {
    id: "10831dae-b031-43d5-b8d5-6c6138f36bae",
    email: "test@opsflow.dev",
    role: "admin" // veya STAFF
  };
}
