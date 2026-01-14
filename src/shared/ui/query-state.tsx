import type { ReactNode } from 'react'

type QueryStateProps<T> = {
  data: T | undefined
  isLoading: boolean
  error: Error | null
  loading: ReactNode
  empty?: ReactNode
  renderError?: (error: Error) => ReactNode
  children: (data: T) => ReactNode
}

export function QueryState<T>({
  data,
  isLoading,
  error,
  loading,
  empty,
  renderError,
  children,
}: QueryStateProps<T>) {
  if (isLoading) {
    return <>{loading}</>
  }

  if (error) {
    return <>{renderError?.(error)}</>
  }

  if (!data) {
    return <>{empty}</>
  }

  return <>{children(data)}</>
}
