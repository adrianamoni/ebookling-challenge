import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest'
import { renderWithProviders, screen, userEvent, waitFor } from '@/test/test-utils'
import { server } from '@/test/mocks/server'
import { UsersPage } from '@/pages/users/ui/users-page'
import { useUsersStore } from '@/features/users/model/store'

describe('UsersPage Integration', () => {
  beforeAll(() => server.listen())
  afterEach(() => {
    server.resetHandlers()
    useUsersStore.setState({ searchQuery: '' })
  })
  afterAll(() => server.close())

  it('should render users list after loading', async () => {
    renderWithProviders(<UsersPage />)

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument()
    })

    expect(screen.getByText('Ervin Howell')).toBeInTheDocument()
    expect(screen.getByText('Clementine Bauch')).toBeInTheDocument()
  })

  it('should filter users by name in real-time', async () => {
    const user = userEvent.setup()
    renderWithProviders(<UsersPage />)

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument()
    })

    const searchInput = screen.getByPlaceholderText('Buscar por nombre...')
    await user.type(searchInput, 'Ervin')

    await waitFor(() => {
      expect(screen.getByText('Ervin Howell')).toBeInTheDocument()
      expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument()
      expect(screen.queryByText('Clementine Bauch')).not.toBeInTheDocument()
    })
  })

  it('should show empty state when no users match filter', async () => {
    const user = userEvent.setup()
    renderWithProviders(<UsersPage />)

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument()
    })

    const searchInput = screen.getByPlaceholderText('Buscar por nombre...')
    await user.type(searchInput, 'xyz123nonexistent')

    await waitFor(() => {
      expect(screen.getByText('No se encontraron usuarios')).toBeInTheDocument()
    })
  })

  it('should clear filter and show all users', async () => {
    const user = userEvent.setup()
    renderWithProviders(<UsersPage />)

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument()
    })

    const searchInput = screen.getByPlaceholderText('Buscar por nombre...')
    await user.type(searchInput, 'Ervin')

    await waitFor(() => {
      expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument()
    })

    await user.clear(searchInput)

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument()
      expect(screen.getByText('Ervin Howell')).toBeInTheDocument()
      expect(screen.getByText('Clementine Bauch')).toBeInTheDocument()
    })
  })
})
