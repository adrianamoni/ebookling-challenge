import { useQuery } from '@tanstack/react-query'
import { usersApi } from '@/features/users/api/users-api'

export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => usersApi.getById(id),
    enabled: !!id,
  })
}
