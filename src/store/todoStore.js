import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useTodoStore = create(
  persist(
    (set, get) => ({
      tasks: [],
      user: null,
      filter: 'all', // 'all', 'open', 'completed'
      searchQuery: '',

      // User actions
      setUser: (user) => {
        console.log('Setting user in store:', user);
        set({ user });
        console.log('User set successfully, new state:', get().user);
      },
      logout: () => {
        console.log('Logging out user');
        set({ user: null, tasks: [] });
      },

      // Task actions
      addTask: (task) => {
        const newTask = {
          id: Date.now().toString(),
          ...task,
          createdAt: new Date().toISOString(),
          status: 'open',
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      toggleTaskStatus: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: task.status === 'open' ? 'completed' : 'open' }
              : task
          ),
        }));
      },

      // Filter and search
      setFilter: (filter) => set({ filter }),
      setSearchQuery: (query) => set({ searchQuery: query }),

      // Computed values
      getFilteredTasks: () => {
        const { tasks, filter, searchQuery } = get();
        let filtered = tasks;

        // Apply search filter
        if (searchQuery) {
          filtered = filtered.filter(
            (task) =>
              task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              task.description.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        // Apply status filter
        if (filter === 'open') {
          filtered = filtered.filter((task) => task.status === 'open');
        } else if (filter === 'completed') {
          filtered = filtered.filter((task) => task.status === 'completed');
        }

        return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      },

      getStats: () => {
        const { tasks } = get();
        const total = tasks.length;
        const completed = tasks.filter((task) => task.status === 'completed').length;
        const open = total - completed;
        const overdue = tasks.filter(
          (task) =>
            task.status === 'open' &&
            task.dueDateTime &&
            new Date(task.dueDateTime) < new Date()
        ).length;

        return { total, completed, open, overdue };
      },
    }),
    {
      name: 'todo-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ tasks: state.tasks, user: state.user }),
      onRehydrateStorage: () => (state) => {
        console.log('Store rehydrated:', state);
      },
    }
  )
); 