import { create } from 'zustand';

const STORAGE_KEY = '@todos_app_state_v2';

const loadSavedTodos = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Storage load error:', e);
  }
  return [];
};

const saveTodos = (todos) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  } catch (e) {
    console.warn('Storage save error:', e);
  }
};

export const useTodoStore = create((set, get) => ({
  todos: loadSavedTodos(),
  filter: 'all',
  searchQuery: '',
  activeTab: 'home',
  selectedCategory: 'All Tasks',
  userName: 'Alex',
  userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop',
  streakDays: 0,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setUserAvatar: (url) => set({ userAvatar: url }),

  addTodo: (titleData) => {
    let title = '';
    let description = '';
    let date = 'Today';
    let time = '10:00 AM';
    let priority = 'Medium';
    let category = 'Work';
    let subtasks = [];

    if (typeof titleData === 'string') {
      title = titleData.trim();
    } else if (titleData && typeof titleData === 'object') {
      title = (titleData.title || '').trim();
      description = (titleData.description || '').trim();
      date = titleData.date || 'Today';
      time = titleData.time || '10:00 AM';
      priority = titleData.priority || 'Medium';
      category = titleData.category || 'Work';
      subtasks = Array.isArray(titleData.subtasks) ? titleData.subtasks : [];
    }

    if (!title) return false;

    const newTodo = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      title,
      description,
      date,
      time,
      priority,
      category,
      subtasks,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const updated = [newTodo, ...state.todos];
      saveTodos(updated);
      return { todos: updated };
    });

    return true;
  },

  toggleTodo: (id) => {
    set((state) => {
      const updated = state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      saveTodos(updated);
      return { todos: updated };
    });
  },

  toggleSubtask: (todoId, subtaskId) => {
    set((state) => {
      const updated = state.todos.map((todo) => {
        if (todo.id !== todoId) return todo;
        const updatedSubtasks = (todo.subtasks || []).map((sub) =>
          sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
        );
        const allDone = updatedSubtasks.length > 0 && updatedSubtasks.every((s) => s.completed);
        return {
          ...todo,
          subtasks: updatedSubtasks,
          completed: allDone ? true : todo.completed,
        };
      });
      saveTodos(updated);
      return { todos: updated };
    });
  },

  removeTodo: (id) => {
    set((state) => {
      const updated = state.todos.filter((todo) => todo.id !== id);
      saveTodos(updated);
      return { todos: updated };
    });
  },

  editTodo: (id, updatedFields) => {
    set((state) => {
      const updated = state.todos.map((todo) => {
        if (todo.id !== id) return todo;
        if (typeof updatedFields === 'string') {
          const trimmed = updatedFields.trim();
          return trimmed ? { ...todo, title: trimmed } : todo;
        }
        return { ...todo, ...updatedFields };
      });
      saveTodos(updated);
      return { todos: updated };
    });

    return true;
  },

  clearCompleted: () => {
    set((state) => {
      const updated = state.todos.filter((todo) => !todo.completed);
      saveTodos(updated);
      return { todos: updated };
    });
  },

  toggleAll: () => {
    const { todos } = get();
    const allCompleted = todos.length > 0 && todos.every((t) => t.completed);

    const updated = todos.map((todo) => ({
      ...todo,
      completed: !allCompleted,
    }));
    saveTodos(updated);
    set({ todos: updated });
  },

  setFilter: (filter) => set({ filter }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
