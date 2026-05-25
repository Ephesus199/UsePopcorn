# usePopcorn

A React learning app for searching movies, viewing details, rating films, and tracking watched titles.

This project was built as part of a React study track and demonstrates:

- Custom hooks for data fetching and local storage state
- Keyboard shortcut support
- Movie search via the OMDB API
- Stateful watched list with ratings and statistics
- Simple Vite-powered React setup

## Features

- Search movies by title with live API results
- Show movie details and poster art
- Rate movies with a star rating component
- Add watched movies to a saved list
- Persist watched movies in `localStorage`
- Keyboard shortcuts for search focus and closing details
- Summary stats for watched movies

## Tech stack

- React 19
- Vite
- Plain CSS styling
- Browser `fetch()` for OMDB API queries

## Prerequisites

- Node.js 16 or newer
- npm (or yarn / pnpm)

## Setup

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build the production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Usage

1. Open the app in the browser using the Vite development URL.
2. Type a movie title into the search input.
3. Click a result to view movie details.
4. Use the star rating component to rate the movie.
5. Add the movie to your watched list and see saved stats.
6. The watched list is stored in `localStorage`, so it remains after refresh.

## Important details

- Movie data is loaded from the OMDB API using a built-in API key.
- Search queries require at least 3 characters before the API request is made.
- The watched list is persisted under the `watched` key in browser storage.

## Key files

- `src/App.jsx` — main application shell and UI layout
- `src/useMovies.jsx` — custom hook for OMDB search and loading state
- `src/useLocalStorageState.jsx` — reusable localStorage-backed state hook
- `src/useKey.jsx` — keyboard shortcut hook
- `src/StarRating.jsx` — interactive rating component
- `src/index.css` — global styles

## Notes

- This project is intended for learning and experimentation rather than production use.
- If the OMDB API limit is reached, the app may show an error message.
- The API key is currently hardcoded in the source.
