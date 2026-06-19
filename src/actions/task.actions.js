'use server';

import { getSupabaseServer, getSupabaseClient } from '@/lib/supabaseServer';

export async function createTask({ project_id, title, assigned_to }) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from('tasks')
    .insert([{ project_id, title, assigned_to }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function getTasks(project_id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', project_id);
  if (error) throw new Error(error.message);
  return data;
}

export async function getTasksClient(project_id) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', project_id);
  if (error) throw new Error(error.message);
  return data;
}

export async function getTasksClientAll() {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('tasks')
    .select('*');
  if (error) throw new Error(error.message);
  return data;
}

export async function getTaskById(id) {
  if (!id) throw new Error("Task ID is required!");
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function createTaskClient({ project_id, title, assigned_to }) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('tasks')
    .insert([{ project_id, title, assigned_to }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function createTaskServer({ project_id, title, assigned_to }) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from('tasks')
    .insert([{ project_id, title, assigned_to }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function deleteTaskClient(id) {
  if (!id) throw new Error("Task ID is required!");
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);
  if (error) throw new Error(error.message);
  return { success: true };
}

export async function updateTaskClient({ id, title, status, assigned_to }) {
  if (!id) throw new Error("Task ID is required!");
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('tasks')
    .update({ title, status, assigned_to })
    .eq('id', id)
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}
