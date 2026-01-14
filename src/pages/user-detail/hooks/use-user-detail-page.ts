import { useParams, useNavigate } from 'react-router-dom'
import { useUser } from '@/features/users/api/use-user'

export function useUserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const userId = Number(id)
  const { data: user, isLoading, error } = useUser(userId)

  const handleGoBack = () => {
    navigate(-1)
  }

  return {
    user,
    isLoading,
    error,
    handleGoBack,
  }
}
