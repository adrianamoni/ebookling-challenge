import { apiClient } from '@/shared/api/api-client'
import type { User } from '@/features/users/model/types'

export const usersApi = {
  getAll: () => apiClient.get<User[]>('/users'),
  getById: (id: number) => apiClient.get<User>(`/users/${id}`),
}
