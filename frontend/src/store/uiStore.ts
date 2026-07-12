import { create } from 'zustand';

interface UIState {
  sidebarCollapsed: boolean;
  toastMessage: string | null;
  toastType: 'success' | 'error' | 'warning' | 'info';
  modalOpen: string | null;
  toggleSidebar: () => void;
  showToast: (message: string, type?: UIState['toastType']) => void;
  hideToast: () => void;
  openModal: (id: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  toastMessage: null,
  toastType: 'info',
  modalOpen: null,

  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  showToast: (message, type = 'info') =>
    set({ toastMessage: message, toastType: type }),

  hideToast: () => set({ toastMessage: null }),

  openModal: (id) => set({ modalOpen: id }),

  closeModal: () => set({ modalOpen: null }),
}));
