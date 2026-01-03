# usePopcorn

A small learning project exploring React hooks and patterns while building a movie search app.

This repository contains the usePopcorn app from a React learning path. It demonstrates custom hooks, localStorage state, keyboard shortcuts, and a small UI for searching and rating movies.

**Features**

- Search movies with a live query
- Save favorites using localStorage
- Keyboard shortcuts for quick interactions
- Star rating component

**Tech stack**

- React (Vite)
- Modern JavaScript (ESModules)

## Prerequisites

- Node.js 16+ and npm (or pnpm/yarn)

## Install

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project structure (high level)

- [src](src) — application source
  - [src/App.jsx](src/App.jsx) — main app component
  - [src/useMovies.jsx](src/useMovies.jsx) — custom hook for movie handling
  - [src/useLocalStorageState.jsx](src/useLocalStorageState.jsx) — localStorage hook
  - [src/StarRating.jsx](src/StarRating.jsx) — star rating UI
  - other components and hooks used for the app


