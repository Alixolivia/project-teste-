/**
 * useMovies.ts
 * -------------
 * This hook is the "brain" behind browsing and filtering. Every time the
 * filters change (search text, genre, year, or rating), it fetches new
 * movies and gives the component three things: movies, loading, error.
 *
 * There are two ways we ask TMDB for movies:
 *
 *   1. If the user typed something to search for, we call TMDB's search
 *      endpoint (it only understands the text query, not filters), and
 *      then we filter those results ourselves in JavaScript.
 *
 *   2. If the search box is empty, we call TMDB's "discover" endpoint,
 *      which DOES understand genre/year/rating filters directly.
 *
 * This is a common beginner-friendly trick: let the server do the
 * filtering when it can, and do it yourself in JS when it can't.
 */

import { useEffect, useState } from "react";
import { searchMovies, discoverMovies } from "../services/tmdbApi";
import type { Movie, Filters } from "../types/movie.types";

export function useMovies(filters: Filters) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false; // stops us updating state if the component is gone

    async function loadMovies() {
      setLoading(true);
      setError(null);

      try {
        let results: Movie[];

        if (filters.searchText.trim()) {
          // Search mode: fetch by title, then filter the results ourselves
          const searchResults = await searchMovies(filters.searchText);
          results = searchResults.filter((movie) => matchesFilters(movie, filters));
        } else {
          // Browse mode: let TMDB do the filtering for us
          results = await discoverMovies({
            genreId: filters.genreId,
            year: filters.year,
            minRating: filters.minRating,
          });
        }

        if (!isCancelled) setMovies(results);
      } catch (err) {
        if (!isCancelled) setError("Something went wrong loading movies.");
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    // Wait a short moment after the user stops typing/changing filters
    // before actually fetching. This avoids sending a request on every
    // single keystroke while searching.
    const timeoutId = setTimeout(loadMovies, 350);

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [filters.searchText, filters.genreId, filters.year, filters.minRating]);

  return { movies, loading, error };
}

/**
 * Checks whether one movie matches the genre/year/rating filters.
 * Only used in "search mode" (see above) since TMDB's search endpoint
 * can't filter for us.
 */
function matchesFilters(movie: Movie, filters: Filters): boolean {
  if (filters.genreId && !movie.genre_ids.includes(filters.genreId)) {
    return false;
  }

  if (filters.year && !movie.release_date.startsWith(filters.year)) {
    return false;
  }

  if (filters.minRating > 0 && movie.vote_average < filters.minRating) {
    return false;
  }

  return true;
}
