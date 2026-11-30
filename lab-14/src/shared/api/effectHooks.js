import { useEffect, useState } from 'react'
import { useClient } from './client.js'

// Хуки даних вкладок fetch і Axios: запит в ефекті, стан — у компоненті. Що
// повертає кожен хук, описано в useApi.js.
//
// Стартовий проєкт: обидві вкладки поки працюють через ці хуки з fetch
// просто в ефекті, без API-клієнта. Вони не скасовують запиту, не
// відкидають відповіді, яка прийшла запізно, не помічають, що сервер
// недоступний, а «Спробувати ще» нічого не робить. У §4.4 ви переписуєте
// useRequest і useBooking на клієнт вкладки (useClient() з client.js).
function useRequest(path) {
  const client = useClient()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    client.get(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, data, error: null })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, data: undefined, error })
      },
    )
    return () => controller.abort()
  }, [client, path, attempt])

  const current = result?.path === path ? result : null
  return {
    data: current?.data,
    isPending: current === null,
    isError: Boolean(current?.error),
    error: current?.error ?? null,
    refetch: () => setAttempt((count) => count + 1),
  }
}

export function useMovies() {
  return useRequest('/movies')
}

export function useMovie(movieId) {
  return useRequest(`/movies/${movieId}`)
}

export function useMovieSessions(movieId) {
  return useRequest(`/sessions?movieId=${movieId}`)
}

export function useDaySessions(day) {
  return useRequest(`/sessions?day=${day}`)
}

export function useTickets() {
  return useRequest('/tickets')
}

// Бронювання стартового проєкту надсилає запит і викликає onSuccess, хоч би
// що відповів сервер.
export function useBooking(sessionId) {
  const client = useClient()
  const session = useRequest(`/sessions/${sessionId}`)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState(null)

  function mutate(seats, { onSuccess, onError } = {}) {
    setIsPending(true)
    setError(null)
    client.post('/bookings', { sessionId, seats }).then(
      (data) => {
        setIsPending(false)
        onSuccess?.(data)
      },
      (bookError) => {
        setIsPending(false)
        setError(bookError)
        if (bookError.status === 409) session.refetch()
        onError?.(bookError)
      },
    )
  }

  return {
    session,
    book: { mutate, isPending, isError: error !== null, error },
  }
}
