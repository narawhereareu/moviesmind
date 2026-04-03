const IMAGE_URL = import.meta.env.VITE_TMDB_IMAGE_URL;

function MovieCard({ movie }) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
      
      {/* Poster */}
      <img
        src={movie.poster_path 
          ? `${IMAGE_URL}${movie.poster_path}` 
          : 'https://via.placeholder.com/500x750?text=No+Image'}
        alt={movie.title}
        className="w-full object-cover"
      />

      {/* Info */}
      <div className="p-3">
        <h3 className="text-white font-bold text-sm truncate">{movie.title}</h3>
        <div className="flex justify-between items-center mt-1">
          <span className="text-gray-400 text-xs">{movie.release_date?.split('-')[0]}</span>
          <span className="text-yellow-400 text-xs font-bold">⭐ {movie.vote_average?.toFixed(1)}</span>
        </div>
      </div>

    </div>
  );
}

export default MovieCard;