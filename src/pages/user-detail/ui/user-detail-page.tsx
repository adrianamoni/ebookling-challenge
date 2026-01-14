import { ArrowLeft, Mail, Phone, Globe, Building2, MapPin } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { DetailCard } from '@/shared/ui/detail-card'
import { InfoItem } from '@/shared/ui/info-item'
import { PageStatus } from '@/shared/ui/feedback/page-status'
import { QueryState } from '@/shared/ui/query-state'
import { useUserDetailPage } from '@/pages/user-detail/hooks/use-user-detail-page'
import { UserDetailSkeleton } from '@/pages/user-detail/ui/user-detail-skeleton'

export function UserDetailPage() {
  const { user, isLoading, error, handleGoBack } = useUserDetailPage()

  return (
    <QueryState
      data={user}
      isLoading={isLoading}
      error={error}
      loading={<UserDetailSkeleton />}
      renderError={(err) => (
        <PageStatus
          message={`Error al cargar usuario: ${err.message}`}
          variant="error"
          actionLabel="Volver"
          onAction={handleGoBack}
        />
      )}
      empty={
        <PageStatus
          message="Usuario no encontrado"
          actionLabel="Volver"
          onAction={handleGoBack}
        />
      }
    >
      {(user) => (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Button onClick={handleGoBack} variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-3xl font-bold">{user.name}</h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <DetailCard title="Contacto">
              <InfoItem icon={Mail}>
                <a href={`mailto:${user.email}`} className="text-primary hover:underline">
                  {user.email}
                </a>
              </InfoItem>
              <InfoItem icon={Phone}>
                <span>{user.phone}</span>
              </InfoItem>
              <InfoItem icon={Globe}>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {user.website}
                </a>
              </InfoItem>
            </DetailCard>

            <DetailCard title="Empresa">
              <InfoItem icon={Building2}>
                <span className="font-medium">{user.company.name}</span>
              </InfoItem>
              <p className="text-sm italic text-muted-foreground">
                "{user.company.catchPhrase}"
              </p>
              <p className="text-sm text-muted-foreground">{user.company.bs}</p>
            </DetailCard>

            <DetailCard title="Direccion" className="md:col-span-2">
              <InfoItem icon={MapPin} className="items-start">
                <div>
                  <p>{user.address.street}, {user.address.suite}</p>
                  <p>{user.address.city}, {user.address.zipcode}</p>
                </div>
              </InfoItem>
            </DetailCard>
          </div>
        </div>
      )}
    </QueryState>
  )
}
