import { getSupabaseClient } from '@/lib/supabaseServer';

export async function getUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*');

  if (error) throw new Error(error.message);
  return data;
}

export async function getUserById(userId) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw new Error(error.message);
  return data;
}



export async function getUsersClient() {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase.from('users').select('*').order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}

export async function createUserClient({ email, role, name }) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('users')
    .insert([{ email, role, name }])
    .select();
  if (error) throw new Error(error.message);
  return data[0];
}

export async function deleteUserClient(id) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase.from('users').delete().eq('id', id);
  if (error) throw new Error(error.message);
  return { success: true };
}