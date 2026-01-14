import { useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useUsers } from '@/features/users/api/use-users'
import { useUsersStore } from '@/features/users/model/store'

export function useUsersPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: users, isLoading, error } = useUsers()
  const { searchQuery, setSearchQuery } = useUsersStore()

  const urlSearch = searchParams.get('search') ?? ''

  useEffect(() => {
    if (urlSearch !== searchQuery) {
      setSearchQuery(urlSearch)
    }
  }, [urlSearch, searchQuery, setSearchQuery])

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (value) {
      setSearchParams({ search: value })
    } else {
      setSearchParams({})
    }
  }

  const filteredUsers = useMemo(() => {
    if (!users) return []
    if (!searchQuery) return users

    const query = searchQuery.toLowerCase()
    return users.filter((user) =>
      user.name.toLowerCase().includes(query)
    )
  }, [users, searchQuery])

  return {
    users: filteredUsers,
    isLoading,
    error,
    searchQuery,
    handleSearchChange,
  }
}
