import { useTodoStore } from '../store/useTodoStore';
import { supabase } from './supabaseClient';

export const todoService = {
  async fetchTodos() {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('todos')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          useTodoStore.setState({ todos: data });
          return data;
        }
      } catch (err) {
        console.warn('Supabase fetch error:', err.message);
      }
    }
    return useTodoStore.getState().todos;
  },

  async addTodo(todoData) {
    const success = useTodoStore.getState().addTodo(todoData);
    if (supabase && success) {
      try {
        await supabase.from('todos').insert([
          {
            id: todoData.id,
            title: todoData.title,
            description: todoData.description || '',
            category: todoData.category || 'Work',
            priority: todoData.priority || 'Medium',
            time: todoData.time || '12:00 PM',
            completed: todoData.completed || false,
          },
        ]);
      } catch (err) {
        console.warn('Supabase insert error:', err.message);
      }
    }
    return success;
  },

  async toggleTodo(id) {
    useTodoStore.getState().toggleTodo(id);
    if (supabase) {
      try {
        const todo = useTodoStore.getState().todos.find((t) => t.id === id);
        if (todo) {
          await supabase
            .from('todos')
            .update({ completed: todo.completed })
            .eq('id', id);
        }
      } catch (err) {
        console.warn('Supabase toggle error:', err.message);
      }
    }
  },

  async editTodo(id, updatedFields) {
    const success = useTodoStore.getState().editTodo(id, updatedFields);
    if (supabase && success) {
      try {
        await supabase.from('todos').update(updatedFields).eq('id', id);
      } catch (err) {
        console.warn('Supabase update error:', err.message);
      }
    }
    return success;
  },

  async removeTodo(id) {
    useTodoStore.getState().removeTodo(id);
    if (supabase) {
      try {
        await supabase.from('todos').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete error:', err.message);
      }
    }
  },

  async clearCompleted() {
    useTodoStore.getState().clearCompleted();
  },
};
