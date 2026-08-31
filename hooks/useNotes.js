import { useState } from 'react';
import { noteService } from '../services/noteService';

export function useNotes() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const toggleSubtask = async (todoId, subtaskId) => {
    setLoading(true);
    setError(null);
    try {
      const res = await noteService.toggleSubtask(todoId, subtaskId);
      setLoading(false);
      return res;
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to toggle subtask');
      return { success: false, error: err.message };
    }
  };

  const getSubtasks = async (todoId) => {
    try {
      return await noteService.fetchSubtasks(todoId);
    } catch (err) {
      setError(err.message);
      return [];
    }
  };

  return {
    loading,
    error,
    toggleSubtask,
    getSubtasks,
  };
}
