/**
 * MovieCard.tsx
 * --------------
 * Shows one movie's poster, title, year, and rating.
 * This project has no detail page — it's just a browsing/filtering grid —
 * so this card is not clickable, just informational.
 */

import { Film, Star } from "lucide-react";
import { posterUrl } from "../services/tmdbApi";
import type { Movie } from "../types/movie.types";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const image = posterUrl(movie.poster_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";

  return (
    <div className="movie-card">
      <div className="movie-card__poster">
        {image ? (
          <img src={image} alt={movie.title} loading="lazy" />
        ) : (
          // Shown when TMDB has no poster picture for this movie
          <div className="movie-card__no-image">
            <Film size={28} />
          </div>
        )}
      </div>

      <p className="movie-card__title">{movie.title}</p>

      <div className="movie-card__meta">
        <span>{year}</span>
        <span className="movie-card__rating">
          <Star size={13} fill="currentColor" />
          {movie.vote_average.toFixed(1)}
        </span>
      </div>
    </div>
  );
}
