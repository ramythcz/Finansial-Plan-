import { create } from 'zustand'
import type { Note } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-notes'

interface NoteStore {
  notes: Note[]
  upsert: (note: Note) => void
  remove: (id: string) => void
  reset: () => void
}

export const useNoteStore = create<NoteStore>((set) => ({
  notes: loadState(STORAGE_KEY, [] as Note[]),
  upsert: (note) =>
    set((state) => {
      const exists = state.notes.some((n) => n.id === note.id)
      const notes = exists
        ? state.notes.map((n) => (n.id === note.id ? note : n))
        : [note, ...state.notes]
      saveState(STORAGE_KEY, notes)
      return { notes }
    }),
  remove: (id) =>
    set((state) => {
      const notes = state.notes.filter((n) => n.id !== id)
      saveState(STORAGE_KEY, notes)
      return { notes }
    }),
  reset: () => {
    saveState(STORAGE_KEY, [])
    set({ notes: [] })
  },
}))
