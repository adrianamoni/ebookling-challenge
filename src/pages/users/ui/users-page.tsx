import { UserList } from '@/features/users/ui/user-list'
import { SearchInput } from '@/features/users/ui/search-input'
import { PageStatus } from '@/shared/ui/feedback/page-status'
import { QueryState } from '@/shared/ui/query-state'
import { useUsersPage } from '@/pages/users/hooks/use-users-page'
import { UsersListSkeleton } from '@/pages/users/ui/users-list-skeleton'

export function UsersPage() {
  const { users, isLoading, error, searchQuery, handleSearchChange } = useUsersPage()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">Directorio de Usuarios</h1>
        <div className="w-full sm:w-72">
          <SearchInput
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Buscar por nombre..."
          />
        </div>
      </div>

      <QueryState
        data={users}
        isLoading={isLoading}
        error={error}
        loading={<UsersListSkeleton />}
        renderError={(err) => (
          <PageStatus
            message={`Error al cargar usuarios: ${err.message}`}
            variant="error"
          />
        )}
      >
        {(users) => <UserList users={users} />}
      </QueryState>
    </div>
  )
}
