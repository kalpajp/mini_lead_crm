import { create } from "zustand";

/**
 * UI state store for selections, dialogs, etc
 * @type {any}
 */
export const useUIStore = create((set, get) => ({
  selectedRows: new Set(),

  /**
   * Toggle selection of a row
   * @param {string | number} id
   */
  toggleRowSelection(id) {
    set((state) => {
      const newSelection = new Set(state.selectedRows);
      if (newSelection.has(id)) {
        newSelection.delete(id);
      } else {
        newSelection.add(id);
      }
      return { selectedRows: newSelection };
    });
  },

  /**
   * Set selected rows
   * @param {(string | number)[]} ids
   */
  setRowSelection(ids) {
    set({ selectedRows: new Set(ids) });
  },

  /**
   * Clear all selections
   */
  clearSelection() {
    set({ selectedRows: new Set() });
  },

  /**
   * Check if all rows are selected
   * @param {number} totalCount
   * @returns {boolean}
   */
  isAllSelected(totalCount) {
    const { selectedRows } = get();
    return selectedRows.size === totalCount && totalCount > 0;
  },

  /**
   * Select all rows
   * @param {(string | number)[]} ids
   */
  selectAll(ids) {
    set({ selectedRows: new Set(ids) });
  },
}));
