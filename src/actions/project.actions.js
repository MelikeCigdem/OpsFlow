import { createClient } from "@supabase/supabase-js";

export function getSupabaseServer() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    throw new Error("Supabase keys missing in env!");
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}



export function getSupabaseClient() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    throw new Error("Supabase keys missing in env!");
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

// server-side fetch
export async function getProjectsServer() {
  const supabase = getSupabaseServer();
  const { data, error } = await supabase.from("projects").select("*");
  if (error) throw new Error(error.message);
  return data;
}

export async function getProjectById(id) {
  if (!id) throw new Error("Project ID is required!");
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw new Error(error.message);
  return data;
}
export async function getTasksByProjectId(projectId) {
  if (!projectId) throw new Error("Project ID is required!");
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("project_id", projectId);
  if (error) throw new Error(error.message);
  return data;
}

// client-side create
export async function createProjectClient({ name, description }) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .insert([{ name, description }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}
