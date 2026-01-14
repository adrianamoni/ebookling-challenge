import { describe, it, expect, beforeEach } from 'vitest'
import { useUsersStore } from '@/features/users/model/store'

describe('useUsersStore', () => {
  beforeEach(() => {
    useUsersStore.setState({ searchQuery: '' })
  })

  it('should have empty search query by default', () => {
    const { searchQuery } = useUsersStore.getState()
    expect(searchQuery).toBe('')
  })

  it('should update search query', () => {
    const { setSearchQuery } = useUsersStore.getState()

    setSearchQuery('Leanne')

    const { searchQuery } = useUsersStore.getState()
    expect(searchQuery).toBe('Leanne')
  })

  it('should clear search query when set to empty string', () => {
    const { setSearchQuery } = useUsersStore.getState()

    setSearchQuery('test')
    expect(useUsersStore.getState().searchQuery).toBe('test')

    setSearchQuery('')
    expect(useUsersStore.getState().searchQuery).toBe('')
  })
})
