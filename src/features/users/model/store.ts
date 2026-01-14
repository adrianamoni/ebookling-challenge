import { create } from 'zustand'

type UsersState = {
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export const useUsersStore = create<UsersState>((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}))
