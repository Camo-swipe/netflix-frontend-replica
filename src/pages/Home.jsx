import React, { useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import useFetchMovies from '../hooks/useFetchMovies';
import {
  getTopRatedMovies,
  getTrendingMovies,
  getPopularMovies,
  getActionMovies,
  getDramaMovies
} from '../services/tmdb';

function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const topRated = useFetchMovies(getTopRatedMovies);
  const trending = useFetchMovies(getTrendingMovies);
  const popular = useFetchMovies(getPopularMovies);
  const action = useFetchMovies(getActionMovies);
  const drama = useFetchMovies(getDramaMovies);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="bg-netflix-dark text-white">
      <HeroBanner movies={topRated.movies} onMoreInfo={handleMovieClick} />

      <div className="mt-4 space-y-4 md:mt-0 md:space-y-6">
        <MovieRow
          title="Top Rated"
          movies={topRated.movies}
          loading={topRated.loading}
          error={topRated.error}
          onMovieClick={handleMovieClick}
        />
        <MovieRow
          title="Trending Now"
          movies={trending.movies}
          loading={trending.loading}
          error={trending.error}
          onMovieClick={handleMovieClick}
        />
        <MovieRow
          title="Popular Movies"
          movies={popular.movies}
          loading={popular.loading}
          error={popular.error}
          onMovieClick={handleMovieClick}
        />
        <MovieRow
          title="Action Movies"
          movies={action.movies}
          loading={action.loading}
          error={action.error}
          onMovieClick={handleMovieClick}
        />
        <MovieRow
          title="Drama Movies"
          movies={drama.movies}
          loading={drama.loading}
          error={drama.error}
          onMovieClick={handleMovieClick}
        />
      </div>

      <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
    </div>
  );
}

export default Home;

