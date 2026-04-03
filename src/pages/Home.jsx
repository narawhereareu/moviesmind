import { useEffect, useState } from 'react'
import { getPopularMovies } from '../services/tmdp'
import MovieCard from '../component/MovieCard'

function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPopularMovies()
      .then(res => {
        setMovies(res.data.results)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <p className="text-white text-xl">Loading...</p>
    </div>
  )

  return (
    <div className="bg-gray-900 min-h-screen p-6">
      
      {/* Header */}
      <h1 className="text-white text-3xl font-bold mb-6">🎬 Popular Movies</h1>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

    </div>
  )
}

export default Home