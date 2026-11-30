import { create } from 'zustand';

export interface ModalStoreState {
  isExitModalOpen: boolean;
  isLeavesModalOpen: boolean;

  openExitModal: () => void;
  closeExitModal: () => void;
  openLeavesModal: () => void;
  closeLeavesModal: () => void;
  closeAllModals: () => void;
}

export const useModalStore = create<ModalStoreState>((set) => ({
  isExitModalOpen: false,
  isLeavesModalOpen: false,

  openExitModal: () => set({ isExitModalOpen: true }),
  closeExitModal: () => set({ isExitModalOpen: false }),
  openLeavesModal: () => set({ isLeavesModalOpen: true }),
  closeLeavesModal: () => set({ isLeavesModalOpen: false }),
  closeAllModals: () => set({ isExitModalOpen: false, isLeavesModalOpen: false }),
}));
