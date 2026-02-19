import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { getImageUrl } from '../services/tmdb';

function MovieCard({ movie, onClick }) {
  const poster = getImageUrl(movie.poster_path || movie.backdrop_path, 'w342');

  return (
    <button
      type="button"
      onClick={() => onClick && onClick(movie)}
      className="group relative h-40 min-w-[150px] overflow-hidden rounded-md bg-zinc-900 text-left shadow-md transition-transform duration-300 hover:z-20 hover:scale-110 hover:shadow-poster-hover sm:h-48 sm:min-w-[180px] md:h-52 md:min-w-[200px]"
    >
      {poster && (
        <img
          src={poster}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-2 bottom-2 flex flex-col space-y-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="line-clamp-1 text-xs font-semibold text-white sm:text-sm">
          {movie.title || movie.name}
        </p>
        <div className="flex items-center space-x-1 text-[11px] text-gray-200 sm:text-xs">
          {movie.vote_average && (
            <span className="flex items-center">
              <StarIcon className="mr-0.5 h-3 w-3 text-yellow-400" />
              {movie.vote_average.toFixed(1)}
            </span>
          )}
          {movie.release_date && (
            <span className="text-gray-300">
              {new Date(movie.release_date).getFullYear()}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export default MovieCard;

