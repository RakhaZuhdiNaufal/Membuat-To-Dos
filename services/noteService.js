import { useTodoStore } from '../store/useTodoStore';

export const noteService = {
  async toggleSubtask(todoId, subtaskId) {
    useTodoStore.getState().toggleSubtask(todoId, subtaskId);
    return { success: true };
  },

  async fetchSubtasks(todoId) {
    const todos = useTodoStore.getState().todos;
    const target = todos.find((t) => t.id === todoId);
    return target ? target.subtasks || [] : [];
  },
};
