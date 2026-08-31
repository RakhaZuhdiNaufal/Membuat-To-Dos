import { useState, useEffect, useCallback } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { todoService } from '../services/todoService';

export function useTodos() {
  const todos = useTodoStore((state) => state.todos);
  const filter = useTodoStore((state) => state.filter);
  const searchQuery = useTodoStore((state) => state.searchQuery);
  const setFilter = useTodoStore((state) => state.setFilter);
  const setSearchQuery = useTodoStore((state) => state.setSearchQuery);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await todoService.fetchTodos();
    } catch (err) {
      setError(err.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (todoData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await todoService.addTodo(todoData);
      setLoading(false);
      return res;
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return false;
    }
  };

  const toggleTodo = async (id) => {
    try {
      await todoService.toggleTodo(id);
    } catch (err) {
      setError(err.message);
    }
  };

  const editTodo = async (id, updatedFields) => {
    setLoading(true);
    try {
      const res = await todoService.editTodo(id, updatedFields);
      setLoading(false);
      return res;
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return false;
    }
  };

  const removeTodo = async (id) => {
    try {
      await todoService.removeTodo(id);
    } catch (err) {
      setError(err.message);
    }
  };

  const clearCompleted = async () => {
    try {
      await todoService.clearCompleted();
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    todos,
    filter,
    searchQuery,
    loading,
    error,
    setFilter,
    setSearchQuery,
    fetchTodos,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    clearCompleted,
  };
}
