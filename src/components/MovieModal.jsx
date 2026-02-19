import React, { useEffect } from 'react';
import { XMarkIcon, PlayIcon } from '@heroicons/react/24/solid';
import { getBackdropUrl } from '../services/tmdb';

function MovieModal({ movie, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!movie) return null;

  const backdrop = getBackdropUrl(movie.backdrop_path || movie.poster_path);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-lg bg-zinc-900 text-white shadow-2xl">
        <div className="relative h-56 w-full bg-black sm:h-64 md:h-72">
          {backdrop && (
            <img
              src={backdrop}
              alt={movie.title}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-black/5" />
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full bg-black/60 p-1.5 text-white shadow-md transition hover:bg-black/80"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-4 bottom-4">
            <h2 className="max-w-xl text-2xl font-extrabold drop-shadow md:text-3xl">
              {movie.title || movie.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              {movie.vote_average && (
                <span className="rounded border border-green-500 px-2 py-0.5 text-green-400">
                  {movie.vote_average.toFixed(1)} Rating
                </span>
              )}
              {movie.release_date && (
                <span className="text-gray-200">
                  {new Date(movie.release_date).getFullYear()}
                </span>
              )}
              {movie.original_language && (
                <span className="text-gray-300 uppercase">
                  {movie.original_language}
                </span>
              )}
            </div>
            <button
              type="button"
              className="mt-3 inline-flex items-center rounded bg-white px-4 py-2 text-sm font-semibold text-black shadow-md transition hover:bg-gray-200 md:px-5 md:py-2.5"
            >
              <PlayIcon className="mr-2 h-5 w-5" />
              Play
            </button>
          </div>
        </div>

        <div className="max-h-[260px] space-y-3 overflow-y-auto px-4 py-4 text-sm text-gray-100 sm:px-6 sm:py-5 md:text-base">
          {movie.overview && (
            <p className="leading-relaxed text-gray-200">{movie.overview}</p>
          )}
          <div className="flex flex-wrap gap-4 text-xs text-gray-300 sm:text-sm">
            {movie.release_date && (
              <div>
                <span className="text-gray-400">Release date: </span>
                {movie.release_date}
              </div>
            )}
            {movie.vote_count && (
              <div>
                <span className="text-gray-400">Votes: </span>
                {movie.vote_count}
              </div>
            )}
            {movie.original_language && (
              <div>
                <span className="text-gray-400">Language: </span>
                {movie.original_language.toUpperCase()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;

