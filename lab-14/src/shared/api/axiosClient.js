import axios from 'axios'
import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'
// API-клієнт на Axios (§4.5): ті самі методи get і post і той самий
// контракт, що описаний у fetchClient.js, і ті самі тести,
// tests/client.test.js.
const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (axios.isCancel(error)) throw error
    if (error.response) {
      const { status, data } = error.response
      throw new HttpError(
        status,
        data?.message ?? `Помилка ${status}`,
        data ?? null,
      )
    }
    throw new HttpError(0, 'Сервер недоступний')
  },
)

export const axiosClient = {
  get(path, { signal } = {}) {
    return api.get(path, { signal })
  },
  post(path, body, { signal } = {}) {
    return api.post(path, body, { signal })
  },
}
