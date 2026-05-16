import { create } from "zustand";

interface UIState {
  selectedRows: Set<string | number>;
  toggleRowSelection: (id: string | number) => void;
  setRowSelection: (ids: (string | number)[]) => void;
  clearSelection: () => void;
  isAllSelected: (totalCount: number) => boolean;
  selectAll: (ids: (string | number)[]) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  selectedRows: new Set(),
  
  toggleRowSelection: (id) =>
    set((state) => {
      const newSelection = new Set(state.selectedRows);
      if (newSelection.has(id)) {
        newSelection.delete(id);
      } else {
        newSelection.add(id);
      }
      return { selectedRows: newSelection };
    }),
  
  setRowSelection: (ids) =>
    set({ selectedRows: new Set(ids) }),
  
  clearSelection: () =>
    set({ selectedRows: new Set() }),
  
  isAllSelected: (totalCount) => {
    const { selectedRows } = get();
    return selectedRows.size === totalCount && totalCount > 0;
  },

  selectAll: (ids) =>
    set({ selectedRows: new Set(ids) }),
}));
