/**
 * MovieGrid.tsx
 * --------------
 * Lays out all the movie cards in a responsive grid.
 * Also handles the two "nothing to show yet" cases: still loading,
 * or no movies matched the current search/filters.
 */

import { Loader2, SearchX } from "lucide-react";
import { MovieCard } from "./MovieCard";
import type { Movie } from "../types/movie.types";

interface MovieGridProps {
  movies: Movie[];
  loading: boolean;
}

export function MovieGrid({ movies, loading }: MovieGridProps) {
  if (loading) {
    return (
      <div className="status-message">
        <Loader2 size={22} className="spin" />
        <span>Loading movies...</span>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="status-message">
        <SearchX size={22} />
        <span>No movies match your search and filters. Try changing them.</span>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
