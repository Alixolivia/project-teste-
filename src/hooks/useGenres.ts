/**
 * useGenres.ts
 * -------------
 * Fetches the list of genres (Action, Comedy, Drama...) one single time
 * when the app first loads, so we can fill the genre dropdown with it.
 */

import { useEffect, useState } from "react";
import { getGenres } from "../services/tmdbApi";
import type { Genre } from "../types/movie.types";

export function useGenres() {
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    getGenres().then(setGenres);
  }, []); // empty [] means "only run this once, when the component first appears"

  return genres;
}
