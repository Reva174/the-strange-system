import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Discovery = {
  id: string
  kind: string
  title: string
  detail: string
  createdAt: string
}

type SystemStore = {
  discoveries: Discovery[]
  visitedRooms: string[]
  toast: string | null
  addDiscovery: (kind: string, title: string, detail: string) => void
  removeDiscovery: (id: string) => void
  clearDiscoveries: () => void
  visitRoom: (room: string) => void
  notify: (message: string) => void
  dismissToast: () => void
}

export const useSystemStore = create<SystemStore>()(persist((set) => ({
  discoveries: [],
  visitedRooms: [],
  toast: null,
  addDiscovery: (kind, title, detail) => set((state) => ({
    discoveries: [{ id: crypto.randomUUID(), kind, title, detail, createdAt: new Date().toISOString() }, ...state.discoveries],
    toast: 'Filed in the archive. It knows you looked.',
  })),
  removeDiscovery: (id) => set((state) => ({ discoveries: state.discoveries.filter((item) => item.id !== id) })),
  clearDiscoveries: () => set({ discoveries: [], toast: 'Archive emptied. The walls are listening.' }),
  visitRoom: (room) => set((state) => ({ visitedRooms: state.visitedRooms.includes(room) ? state.visitedRooms : [...state.visitedRooms, room] })),
  notify: (message) => set({ toast: message }),
  dismissToast: () => set({ toast: null }),
}), { name: 'strange-system-v1', partialize: (state) => ({ discoveries: state.discoveries, visitedRooms: state.visitedRooms }) }))
