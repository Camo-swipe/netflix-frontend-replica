import React, { useMemo } from 'react';
import { PlayIcon, InformationCircleIcon } from '@heroicons/react/24/solid';
import { getBackdropUrl } from '../services/tmdb';

function truncate(text, maxLength) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1)}…`;
}

function HeroBanner({ movies, onMoreInfo }) {
  const movie = useMemo(() => {
    if (!movies || movies.length === 0) return null;
    const index = Math.floor(Math.random() * Math.min(movies.length, 10));
    return movies[index];
  }, [movies]);

  if (!movie) {
    return (
      <section className="relative h-[60vh] bg-black md:h-[75vh]">
        <div className="flex h-full items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-600 border-t-netflix-red" />
        </div>
      </section>
    );
  }

  const backdrop = getBackdropUrl(movie.backdrop_path || movie.poster_path);

  return (
    <section className="relative h-[60vh] bg-black md:h-[75vh]">
      <div className="absolute inset-0">
        {backdrop && (
          <img
            src={backdrop}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-netflix-dark/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-dark via-netflix-dark/40 to-transparent" />
      </div>

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pb-16 pt-24 md:px-8 md:pb-24 md:pt-32">
          <h1 className="max-w-xl text-3xl font-extrabold drop-shadow-lg md:text-5xl lg:text-6xl">
            {movie.title || movie.name}
          </h1>
          <p className="mt-4 max-w-xl text-sm text-gray-200 md:text-base">
            {truncate(movie.overview, 180)}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="flex items-center rounded bg-white px-4 py-2 text-sm font-semibold text-black shadow-md transition hover:bg-gray-200 md:px-6 md:py-2.5 md:text-base"
            >
              <PlayIcon className="mr-2 h-5 w-5 md:h-6 md:w-6" />
              Play
            </button>
            <button
              type="button"
              onClick={() => onMoreInfo && onMoreInfo(movie)}
              className="flex items-center rounded bg-gray-700/80 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-gray-600/90 md:px-6 md:py-2.5 md:text-base"
            >
              <InformationCircleIcon className="mr-2 h-5 w-5 md:h-6 md:w-6" />
              More Info
            </button>
          </div>

          <div className="mt-6 flex items-center space-x-3 text-xs text-gray-300 md:text-sm">
            {movie.vote_average && (
              <span className="rounded border border-green-500 px-2 py-0.5 text-green-400">
                {movie.vote_average.toFixed(1)} Rating
              </span>
            )}
            {movie.release_date && (
              <span>{new Date(movie.release_date).getFullYear()}</span>
            )}
            {movie.original_language && (
              <span className="uppercase">
                {movie.original_language}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;

