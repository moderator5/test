import { create } from 'zustand'

export const useContactStore = create((set) => ({
  contacts: [],

  addContact: (name, phone) => set((state) => ({
    contacts: [{ id: Math.random(), name, phone }, ...state.contacts]
  })),

  deleteContact: (id) => set((state) => ({
    contacts: state.contacts.filter(c => c.id !== id)
  }))
}))

export default useContactStore;