import { supabaseServer } from '@/lib/supabaseServer';

export async function createTask({ project_id, title, assigned_to }) {
  const { data, error } = await supabaseServer
    .from('tasks')
    .insert([{ project_id, title, assigned_to }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function getTasks(project_id) {
  const { data, error } = await supabaseServer
    .from('tasks')
    .select('*')
    .eq('project_id', project_id);
  if (error) throw new Error(error.message);
  return data;
}
