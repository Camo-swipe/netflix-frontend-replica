import React from 'react';
import MovieCard from './MovieCard';

function MovieRow({ title, movies, loading, error, onMovieClick }) {
  return (
    <section className="relative mb-6 px-4 md:mb-8 md:px-8">
      <h2 className="mb-3 text-sm font-semibold text-gray-100 sm:text-base md:text-lg">
        {title}
      </h2>

      {loading ? (
        <div className="flex h-32 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-netflix-red" />
        </div>
      ) : error ? (
        <div className="h-24 rounded-md bg-red-900/40 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      ) : (
        <div className="no-scrollbar flex space-x-2 overflow-x-auto pb-2">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={onMovieClick}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieRow;

