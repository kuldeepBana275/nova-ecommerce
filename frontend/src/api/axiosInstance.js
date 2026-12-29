import axios from 'axios'
import { BASE_URL, TOKEN_KEY } from './endpoints'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log('[API Request]:', config.method?.toUpperCase(), config.url, config.data || '')
    return config
  },
  (error) => {
    console.log('[API Request Error]:', error)
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    console.log('[API Response]:', response.config.url, response.data)
    return response
  },
  (error) => {
    console.log('[API Response Error]:', error?.response?.data || error.message)
    return Promise.reject(error)
  }
)

export default api