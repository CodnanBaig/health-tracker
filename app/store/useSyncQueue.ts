import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export type QueuedWrite = {
  id: string;
  collection: 'workouts' | 'meals' | 'sleep' | 'users' | 'coach';
  path: string; // full Firestore path
  payload: any;
  op: 'set' | 'update' | 'delete';
  pendingSync: boolean;
  createdAt: number;
};

const STORAGE_KEY = 'fitmind.sync.queue.v1';

async function persistQueue(queue: QueuedWrite[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
}

async function loadQueue(): Promise<QueuedWrite[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as QueuedWrite[]) : [];
}

export type SyncQueueState = {
  queue: QueuedWrite[];
};

export type SyncQueueActions = {
  hydrate: () => Promise<void>;
  enqueue: (write: Omit<QueuedWrite, 'createdAt' | 'pendingSync' | 'id'>) => Promise<QueuedWrite>;
  markSynced: (id: string) => Promise<void>;
  popNext: () => Promise<QueuedWrite | undefined>;
};

export const useSyncQueue = create<SyncQueueState & SyncQueueActions>()(
  immer((set, get) => ({
    queue: [],
    hydrate: async () => {
      const data = await loadQueue();
      set((state) => {
        state.queue = data;
      });
    },
    enqueue: async (write) => {
      const newWrite: QueuedWrite = {
        ...write,
        id: Math.random().toString(36).slice(2),
        pendingSync: true,
        createdAt: Date.now()
      };
      const next = [...get().queue, newWrite];
      set((state) => {
        state.queue = next;
      });
      await persistQueue(next);
      return newWrite;
    },
    markSynced: async (id) => {
      const next = get().queue.filter((w) => w.id !== id);
      set((state) => {
        state.queue = next;
      });
      await persistQueue(next);
    },
    popNext: async () => {
      const next = [...get().queue].sort((a, b) => a.createdAt - b.createdAt)[0];
      return next;
    }
  }))
);

