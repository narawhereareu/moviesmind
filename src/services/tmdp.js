import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'en-US',
  },
})

export const getPopularMovies = () => api.get('/movie/popular');

export default api  // ✅ เปลี่ยน tmdp → api