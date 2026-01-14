import { Button } from '@/shared/ui/button'

type PageStatusProps = {
  message: string
  variant?: 'error' | 'empty'
  actionLabel?: string
  onAction?: () => void
}

export function PageStatus({
  message,
  variant = 'empty',
  actionLabel,
  onAction
}: PageStatusProps) {
  return (
    <div className="flex h-64 flex-col items-center justify-center gap-4">
      <p className={variant === 'error' ? 'text-destructive' : 'text-muted-foreground'}>
        {message}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
