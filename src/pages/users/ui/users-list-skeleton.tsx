import { UserCardSkeleton } from '@/features/users/ui/user-card-skeleton'

export function UsersListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <UserCardSkeleton key={index} />
      ))}
    </div>
  )
}
