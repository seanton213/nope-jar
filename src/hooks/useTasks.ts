import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import { Task, TaskCategory } from '../types';

const STORAGE_KEY = '@nope_jar_tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setTasks(JSON.parse(raw));
      })
      .finally(() => setLoading(false));
  }, []);

  const persist = useCallback(async (updated: Task[]) => {
    setTasks(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, []);

  const addTask = useCallback(
    async (title: string, category: TaskCategory, note?: string) => {
      const task: Task = {
        id: Date.now().toString(),
        title,
        note,
        category,
        createdAt: Date.now(),
        status: 'noping',
      };
      await persist([task, ...tasks]);
      return task;
    },
    [tasks, persist]
  );

  const completeTask = useCallback(
    async (id: string) => {
      await persist(
        tasks.map((t) =>
          t.id === id ? { ...t, status: 'done', doneAt: Date.now() } : t
        )
      );
    },
    [tasks, persist]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      await persist(tasks.filter((t) => t.id !== id));
    },
    [tasks, persist]
  );

  const nopingTasks = tasks.filter((t) => t.status === 'noping');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  const longestNope = nopingTasks.reduce<Task | null>((oldest, t) => {
    if (!oldest || t.createdAt < oldest.createdAt) return t;
    return oldest;
  }, null);

  return {
    tasks,
    nopingTasks,
    doneTasks,
    longestNope,
    loading,
    addTask,
    completeTask,
    deleteTask,
  };
}
