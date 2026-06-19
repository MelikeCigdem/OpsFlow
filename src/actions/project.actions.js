'use server';

import { getSupabaseServer, getSupabaseClient } from "@/lib/supabaseServer";

// server-side fetch
export async function getProjectsServer() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase.from("projects").select("*");
  if (error) throw new Error(error.message);
  return data;
}

export async function getProjects() {
  return getProjectsServer();
}

export async function getProjectsClient() {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase.from("projects").select("*");
  if (error) throw new Error(error.message);
  return data;
}

export async function getProjectById(id) {
  if (!id) throw new Error("Project ID is required!");
  const supabase = await getSupabaseServer();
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
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("project_id", projectId);
  if (error) throw new Error(error.message);
  return data;
}

// client-side create
export async function createProjectClient({ name, description }) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .insert([{ name, description }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function createProjectServer({ name, description }) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("projects")
    .insert([{ name, description }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function deleteProjectClient(id) {
  if (!id) throw new Error("Project ID is required!");
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id);
  if (error) throw new Error(error.message);
  return { success: true };
}

export async function updateProjectClient({ id, name, description }) {
  if (!id) throw new Error("Project ID is required!");
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .update({ name, description })
    .eq("id", id)
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}
