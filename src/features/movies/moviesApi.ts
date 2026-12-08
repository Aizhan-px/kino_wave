import { baseApi } from "@/app/baseApi"
import type { MovieCategory, DiscoverArgs } from "./types"
import {
    moviesResponseSchema,
    movieDetailsSchema,
    genresResponseSchema,
    creditsResponseSchema,
    type MoviesResponse,
    type MovieDetails,
    type GenresResponse,
    type CreditsResponse,
} from "./schemas"

const LANGUAGE = "en-US"

export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        moviesByCategory: build.query<MoviesResponse, { category: MovieCategory; page: number }>({
            query: ({ category, page }) => ({
                url: `movie/${category}`,
                params: { language: LANGUAGE, page },
            }),
            responseSchema: moviesResponseSchema,
        }),
        searchMovies: build.query<MoviesResponse, { query: string; page: number }>({
            query: ({ query, page }) => ({
                url: "search/movie",
                params: { query, page, language: LANGUAGE },
            }),
            responseSchema: moviesResponseSchema,
        }),
        getMoviesById: build.query<MovieDetails, number>({
            query: (id) => ({
                url: `movie/${id}`,
                params: { language: LANGUAGE },
            }),
            responseSchema: movieDetailsSchema,
        }),
        getGenres: build.query<GenresResponse, void>({
            query: () => ({
                url: "genre/movie/list",
                params: { language: LANGUAGE },
            }),
            responseSchema: genresResponseSchema,
        }),
        discoverMovies: build.query<MoviesResponse, DiscoverArgs>({
            query: ({ sortBy, genres, ratingMin, ratingMax, page }) => ({
                url: "discover/movie",
                params: {
                    language: LANGUAGE,
                    sort_by: sortBy,
                    with_genres: genres.length ? genres.join("|") : undefined,
                    "vote_average.gte": ratingMin,
                    "vote_average.lte": ratingMax,
                    page,
                },
            }),
            responseSchema: moviesResponseSchema,
        }),
        getMovieCredits: build.query<CreditsResponse, number>({
            query: (id) => ({
                url: `movie/${id}/credits`,
                params: { language: LANGUAGE },
            }),
            responseSchema: creditsResponseSchema,
        }),
        getSimilarMovies: build.query<MoviesResponse, number>({
            query: (id) => ({
                url: `movie/${id}/similar`,
                params: { language: LANGUAGE, page: 1 },
            }),
            responseSchema: moviesResponseSchema,
        }),
    }),
})

export const {
    useMoviesByCategoryQuery,
    useSearchMoviesQuery,
    useGetMoviesByIdQuery,
    useDiscoverMoviesQuery,
    useGetGenresQuery,
    useGetMovieCreditsQuery,
    useGetSimilarMoviesQuery,
} = moviesApi
