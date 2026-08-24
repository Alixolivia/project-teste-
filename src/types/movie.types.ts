/**
 * movie.types.ts
 * ----------------
 * This file describes the SHAPE of our data. It has no logic — just
 * labels for what fields exist and what type each one is (string,
 * number, etc). TypeScript then warns us if we misspell a field name
 * or use the wrong type anywhere else in the app.
 */

// One movie, as returned by TMDB's search and discover endpoints.
export interface Movie {
  id: number;
  title: string;
  poster_path: string | null; // can be null if TMDB has no poster image
  release_date: string; // looks like "2014-11-05"
  vote_average: number; // rating out of 10
  genre_ids: number[]; // list of genre ID numbers, e.g. [878, 12]
}

// One genre, e.g. { id: 878, name: "Science Fiction" }
export interface Genre {
  id: number;
  name: string;
}

// This describes the filters the user can pick.
// We keep this in one place so every component agrees on the shape.
export interface Filters {
  searchText: string; // what the user typed in the search box
  genreId: number | null; // null means "any genre"
  year: string; // empty string means "any year"
  minRating: number; // 0 means "any rating"
}
