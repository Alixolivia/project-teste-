# Movie Browser — React + TypeScript + TMDB API

A simple movie browsing app: search by title, and filter by genre, year,
and minimum rating. Built as a beginner-friendly learning project.

## Getting Started

1. **Install Node.js** (v18+) if you don't have it: https://nodejs.org

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get a free TMDB API key**
   - Create an account at https://www.themoviedb.org
   - Go to Settings → API → request a Developer key
   - Copy the "API Key (v3 auth)" string

4. **Add your key**
   ```bash
   cp .env.example .env
   ```
   Then open `.env` and paste your key after `VITE_TMDB_API_KEY=`

5. **Run it**
   ```bash
   npm run dev
   ```
   Open the URL it prints (usually http://localhost:5173).

## Project Structure

```
src/
  types/movie.types.ts     What our data looks like (Movie, Genre, Filters)
  services/tmdbApi.ts      Every call to TMDB lives here

  hooks/
    useGenres.ts            Loads the genre list once, for the dropdown
    useMovies.ts             The "brain": fetches movies whenever search
                             text or filters change

  components/
    SearchBar.tsx            Text input for searching by title
    FiltersBar.tsx           Genre / Year / Rating dropdowns
    MovieCard.tsx             One poster + title + rating
    MovieGrid.tsx             Lays out all the cards, handles loading/empty

  App.tsx                    Holds all the filter state, puts the page together
  main.tsx                   Entry point — mounts App onto the page
  index.css                  All styling, colors defined at the top
```

## How the data flow works

1. `App.tsx` keeps one object in state called `filters`
   (`{ searchText, genreId, year, minRating }`).
2. `SearchBar` and `FiltersBar` don't store anything themselves — when the
   user types or picks an option, they just call a function that updates
   `filters` in `App.tsx`.
3. Whenever `filters` changes, the `useMovies` hook automatically re-runs
   and fetches new results.
4. If there's search text, we use TMDB's search endpoint and filter the
   results ourselves in JavaScript (search doesn't support genre/year/
   rating filters). If the search box is empty, we use TMDB's "discover"
   endpoint, which supports those filters directly on the server.

This one-way flow (state lives in one place, changes flow up through
callbacks) is the core pattern used in almost all React apps.

## Ideas to try next

- Add pagination ("Load more" button) using TMDB's `page` parameter
- Add a sort dropdown (by rating, by newest)
- Save the last used filters in `localStorage` so they persist on reload
