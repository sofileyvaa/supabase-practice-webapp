// Where the todos are kept.
//
// They live in the `todos` table of the Supabase database, one list per
// signed-in user. We never send the user_id: the database fills it in and
// only ever gives back the signed-in person's own rows.

import { supabase } from './supabase.js'

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)

  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)

  if (error) throw error
}
