import axios from 'axios'

const baseURL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000'
export const api = axios.create({ baseURL })
