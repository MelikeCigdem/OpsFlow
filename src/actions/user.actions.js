import { supabase } from '@/lib/supabase';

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
