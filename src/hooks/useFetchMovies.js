import { useEffect, useState } from 'react';

export default function useFetchMovies(fetcher, options = {}) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetcher(options.page || 1, options.extraParams);

        if (isMounted) {
          setMovies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
    // Intentionally do not depend on fetcher identity to avoid refetch loops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.page]);

  return { movies, loading, error };
}

