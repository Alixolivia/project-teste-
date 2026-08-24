/**
 * tmdbApi.ts
 * -----------
 * This is the ONLY file that knows about TMDB's web address and how to
 * ask it for data. Every other file just calls the simple functions
 * below (like getGenres()) and doesn't need to know how they work.
 *
 * Why do this? If TMDB ever changes their API, we only fix it here —
 * nothing else in the app needs to change.
 */

import type { Movie, Genre } from "../types/movie.types";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;

// TMDB poster images are built like: https://image.tmdb.org/t/p/w342/abc.jpg
export function posterUrl(path: string | null): string | null {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/w342${path}`;
}

/**
 * Get the full list of movie genres (Action, Comedy, Drama, ...).
 * We call this once when the app starts, to fill the genre dropdown.
 */
export async function getGenres(): Promise<Genre[]> {
  const url = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.genres;
}

/**
 * Search for movies by title text.
 * Used when the user types something in the search box.
 */
export async function searchMovies(query: string): Promise<Movie[]> {
  const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results;
}

/**
 * Discover movies using filters (genre, year, minimum rating) but with
 * NO search text. This is what TMDB's "discover" endpoint is built for.
 * Sorted by popularity so the best-known movies show up first.
 */
export async function discoverMovies(options: {
  genreId: number | null;
  year: string;
  minRating: number;
}): Promise<Movie[]> {
  let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc`;

  if (options.genreId) {
    url += `&with_genres=${options.genreId}`;
  }
  if (options.year) {
    url += `&primary_release_year=${options.year}`;
  }
  if (options.minRating > 0) {
    url += `&vote_average.gte=${options.minRating}`;
    // Ignore movies with very few votes so the rating filter feels reliable
    url += `&vote_count.gte=50`;
  }

  const response = await fetch(url);
  const data = await response.json();
  return data.results;
}
