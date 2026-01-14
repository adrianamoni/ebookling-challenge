import { http, HttpResponse } from 'msw'
import { mockUsers } from '@/test/mocks/data'

export const handlers = [
  http.get('https://jsonplaceholder.typicode.com/users', () => {
    return HttpResponse.json(mockUsers)
  }),

  http.get('https://jsonplaceholder.typicode.com/users/:id', ({ params }) => {
    const user = mockUsers.find((u) => u.id === Number(params.id))
    if (!user) {
      return new HttpResponse(null, { status: 404 })
    }
    return HttpResponse.json(user)
  }),
]
