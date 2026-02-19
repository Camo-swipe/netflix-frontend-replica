const API_BASE_URL = 'https://api.themoviedb.org/3';
const RAW_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const EXPLICIT_BEARER = import.meta.env.VITE_TMDB_BEARER_TOKEN;

const API_BEARER_TOKEN =
  EXPLICIT_BEARER || (RAW_API_KEY && RAW_API_KEY.startsWith('eyJ') ? RAW_API_KEY : null);

const API_KEY = API_BEARER_TOKEN ? null : RAW_API_KEY;

const defaultHeaders = {
  accept: 'application/json'
};

async function fetchFromTmdb(endpoint, params = {}) {
  const url = new URL(`${API_BASE_URL}${endpoint}`);

  const headers = { ...defaultHeaders };

  if (API_BEARER_TOKEN) {
    headers.Authorization = `Bearer ${API_BEARER_TOKEN}`;
  } else if (API_KEY) {
    url.searchParams.set('api_key', API_KEY);
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    const message = `Failed to fetch from TMDB (${response.status})`;
    console.error(message);
    throw new Error(message);
  }

  const data = await response.json();

  return data.results || [];
}

export const getTopRatedMovies = (page = 1) =>
  fetchFromTmdb('/movie/top_rated', { page });

export const getTrendingMovies = (page = 1) =>
  fetchFromTmdb('/trending/movie/week', { page });

export const getPopularMovies = (page = 1) =>
  fetchFromTmdb('/movie/popular', { page });

export const getMoviesByGenre = (genreId, page = 1) =>
  fetchFromTmdb('/discover/movie', {
    with_genres: genreId,
    sort_by: 'popularity.desc',
    page
  });

export const getActionMovies = (page = 1) => getMoviesByGenre(28, page);

export const getDramaMovies = (page = 1) => getMoviesByGenre(18, page);

export const getImageUrl = (path, size = 'w500') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : '';

export const getBackdropUrl = (path) =>
  path ? `https://image.tmdb.org/t/p/original${path}` : '';

