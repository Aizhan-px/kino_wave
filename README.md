# KinoWave

A movie discovery web app built on the [TMDB API](https://developer.themoviedb.org/). Browse popular, top rated, upcoming and now playing movies, search by title, filter and sort, read movie details and save favorites.

> Educational project (test assignment). Not a commercial product.

**Live demo:** [kino-wave.vercel.app](https://kino-wave.vercel.app)

![KinoWave screenshot](Docs/screenshot.png)

## Features

- Home page with a random hero banner, search and four movie categories
- Search with pagination, state stored in the URL
- Category page with tabs and pagination
- Filtering and sorting: genres, rating range, reset button
- Movie details: genres, runtime, rating, cast, similar movies
- Favorites saved in `localStorage`
- Light / dark theme
- Global error handling (network error, invalid token, 404)
- API response validation with Zod
- Loaders and skeletons
- 404 page

## Tech stack

React, TypeScript, Redux Toolkit (RTK Query), React Router, Material UI, CSS Modules, Zod, Vite

## Getting started

Requirements: Node.js 18+ and pnpm.

```bash
git clone https://github.com/Aizhan-px/kino_wave.git
cd kino_wave
pnpm install
```

Get a free **API Read Access Token** at [themoviedb.org](https://www.themoviedb.org/settings/api). Copy `.env.example` to `.env` and add your token:

```
VITE_TMDB_ACCESS_TOKEN=your_read_access_token
```

Then:

```bash
pnpm dev      # development server
pnpm build    # production build
pnpm lint     # ESLint
```

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.
Data and images courtesy of [TMDB](https://www.themoviedb.org/).

## Author

Aizhan: [GitHub](https://github.com/Aizhan-px) · [LinkedIn](https://linkedin.com/in/aizhanmysakanova)