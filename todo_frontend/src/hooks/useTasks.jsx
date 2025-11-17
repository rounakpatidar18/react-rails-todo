import { useState, useEffect, useCallback, useMemo } from 'react';
import api, { addTodo } from '../api';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [reloadTrigger, setReloadTrigger] = useState(false);

  // Fetch tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/todos');
        setTasks(res.data);
      } catch (err) {
        console.error('Error fetching tasks:', err);
      }
    };
    fetchTasks();
  }, [reloadTrigger]);

  const handleDelete = useCallback(async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTasks(prev => prev.filter(t => t.id !== id));
      setReloadTrigger(prev => !prev);
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  }, []);

  const handleAddTask = useCallback(async (newTask) => {
    if (!newTask.title.trim()) return;
    try {
      const today = new Date().toISOString().split('T')[0];
      const savedTask = await addTodo({ todo: { ...newTask, status: '1', date: today } });
      setTasks(prev => [...prev, savedTask]);
      setReloadTrigger(prev => !prev);
    } catch (err) {
      console.error('Error adding task:', err);
    }
  }, []);

  const handleUpdateTask = useCallback(async (task) => {
    if (!task) return;
    try {
      const res = await api.put(`/todos/${task.id}`, { todo: task });
      const updated = res.data.todo || res.data;
      setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)));
      setReloadTrigger(prev => !prev);
    } catch (err) {
      console.error('Error updating task:', err);
    }
  }, []);

  // Derived data
  const { pendingTodos, inProgressTodos, completedTodos } = useMemo(() => ({
    pendingTodos: tasks.filter(t => t.status === 1 || t.status === 0),
    inProgressTodos: tasks.filter(t => t.status === 2),
    completedTodos: tasks.filter(t => t.status === 3)
  }), [tasks]);

  const counts = useMemo(() => ({
    pending: pendingTodos.length,
    inProgress: inProgressTodos.length,
    completed: completedTodos.length,
  }), [pendingTodos, inProgressTodos, completedTodos]);

  return {
    tasks,
    handleDelete,
    handleAddTask,
    handleUpdateTask,
    reload: () => setReloadTrigger(prev => !prev),
    pendingTodos,
    inProgressTodos,
    completedTodos,
    counts
  };
}
