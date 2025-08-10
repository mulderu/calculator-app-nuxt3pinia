// stores/history.ts
import { defineStore } from "pinia";

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

const STORAGE_KEY = "calc_history_v1";

export const useHistoryStore = defineStore("history", {
  state: () => ({
    items: [] as HistoryItem[],
  }),
  getters: {
    ordered: (s) => [...s.items].sort((a, b) => b.timestamp - a.timestamp),
  },
  actions: {
    add(entry: Omit<HistoryItem, "id" | "timestamp">) {
      const item: HistoryItem = {
        id: crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2),
        timestamp: Date.now(),
        ...entry,
      };
      this.items.unshift(item);
      this.persist();
    },
    remove(id: string) {
      this.items = this.items.filter((i) => i.id !== id);
      this.persist();
    },
    clear() {
      this.items = [];
      this.persist();
    },
    persist() {
      if (process.client) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
      }
    },
    load() {
      if (process.client) {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          try {
            this.items = JSON.parse(raw);
          } catch {}
        }
      }
    },
  },
});
