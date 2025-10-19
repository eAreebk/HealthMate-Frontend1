import axios from 'axios'
import { API_BASE_URL } from './config.js'

const api = axios.create({ baseURL: API_BASE_URL })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const apiCall = async (url, method = 'GET', data = null) => {
  try {
    const response = await api({ url, method, data })
    return response.data
  } catch (error) {
    throw error.response?.data || error.message
  }
}