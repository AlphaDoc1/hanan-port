import { create } from 'zustand'

interface ToastState {
  title: string
  description?: string
  visible: boolean
  showToast: (title: string, description?: string) => void
  hideToast: () => void
}

export const useUiStore = create<ToastState>((set) => ({
  title: '',
  description: '',
  visible: false,
  showToast: (title, description) => set({ title, description, visible: true }),
  hideToast: () => set({ visible: false }),
}))
