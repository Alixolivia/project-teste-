/**
 * App.tsx
 * --------
 * This is the main (and only) page of the app. It "owns" the filters
 * state — meaning it's the single source of truth for what the user has
 * searched for and picked in the dropdowns.
 *
 * The pattern here is very common in React:
 *   1. App.tsx holds the state (useState)
 *   2. App.tsx passes the current values DOWN to child components as props
 *   3. Child components send changes back UP by calling functions
 *      (like onGenreChange) that App.tsx gave them
 *   4. When state changes, App.tsx re-renders, and the useMovies hook
 *      automatically fetches new results
 */

import { useState } from "react";
import { useGenres } from "./hooks/useGenres";
import { useMovies } from "./hooks/useMovies";
import { SearchBar } from "./components/SearchBar";
import { FiltersBar } from "./components/FiltersBar";
import { MovieGrid } from "./components/MovieGrid";
import type { Filters } from "./types/movie.types";

const DEFAULT_FILTERS: Filters = {
  searchText: "",
  genreId: null,
  year: "",
  minRating: 0,
};

export default function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  const genres = useGenres();
  const { movies, loading } = useMovies(filters);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">🎬 Movie Browser</h1>
        <p className="app__subtitle">Search and filter movies by genre, year, and rating</p>
      </header>

      <SearchBar
        value={filters.searchText}
        onChange={(searchText) => setFilters((prev) => ({ ...prev, searchText }))}
      />

      <FiltersBar
        genres={genres}
        genreId={filters.genreId}
        year={filters.year}
        minRating={filters.minRating}
        onGenreChange={(genreId) => setFilters((prev) => ({ ...prev, genreId }))}
        onYearChange={(year) => setFilters((prev) => ({ ...prev, year }))}
        onRatingChange={(minRating) => setFilters((prev) => ({ ...prev, minRating }))}
      />

      <MovieGrid movies={movies} loading={loading} />
    </div>
  );
}
