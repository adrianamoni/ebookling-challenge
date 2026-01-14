import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type InfoItemProps = {
  icon: LucideIcon
  children: ReactNode
  className?: string
}

export function InfoItem({ icon: Icon, children, className }: InfoItemProps) {
  return (
    <div className={`flex items-center gap-3 ${className ?? ''}`}>
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
      {children}
    </div>
  )
}
