'use server';

import { getSupabaseClient } from '@/lib/supabaseServer';

export async function getCommentsByTaskId(task_id) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('task_id', task_id)
    .order('created_at', { ascending: true });
  if (error) throw new Error(error.message);
  return data;
}

export async function createComment({ task_id, user_id, content }) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('comments')
    .insert([{ task_id, user_id, content }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function deleteComment(id) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('id', id);
  if (error) throw new Error(error.message);
  return { success: true };
}