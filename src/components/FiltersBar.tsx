/**
 * FiltersBar.tsx
 * ---------------
 * Three simple dropdown menus: Genre, Year, and Minimum Rating.
 * Just like SearchBar, this component doesn't store the filter values
 * itself — it just reports changes up to App.tsx, which owns the state.
 */

import type { Genre } from "../types/movie.types";

interface FiltersBarProps {
  genres: Genre[];
  genreId: number | null;
  year: string;
  minRating: number;
  onGenreChange: (genreId: number | null) => void;
  onYearChange: (year: string) => void;
  onRatingChange: (rating: number) => void;
}

// We build a simple list of years to choose from: this year back to 1970.
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR - 1970 + 1 }, (_, i) => CURRENT_YEAR - i);

// A few common rating cutoffs to pick from, out of 10.
const RATING_OPTIONS = [0, 5, 6, 7, 8, 9];

export function FiltersBar({
  genres,
  genreId,
  year,
  minRating,
  onGenreChange,
  onYearChange,
  onRatingChange,
}: FiltersBarProps) {
  return (
    <div className="filters-bar">
      {/* Genre dropdown */}
      <select
        className="filters-bar__select"
        value={genreId ?? ""}
        onChange={(event) => {
          const value = event.target.value;
          onGenreChange(value === "" ? null : Number(value));
        }}
      >
        <option value="">All Genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      {/* Year dropdown */}
      <select
        className="filters-bar__select"
        value={year}
        onChange={(event) => onYearChange(event.target.value)}
      >
        <option value="">All Years</option>
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      {/* Minimum rating dropdown */}
      <select
        className="filters-bar__select"
        value={minRating}
        onChange={(event) => onRatingChange(Number(event.target.value))}
      >
        {RATING_OPTIONS.map((rating) => (
          <option key={rating} value={rating}>
            {rating === 0 ? "Any Rating" : `${rating}+ Rating`}
          </option>
        ))}
      </select>
    </div>
  );
}
