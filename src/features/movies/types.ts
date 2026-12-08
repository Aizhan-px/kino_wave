import type { Movie } from "./schemas"

export type MovieCategory = "popular" | "top_rated" | "upcoming" | "now_playing"

export type FavoriteMovie = Pick<Movie, "id" | "title" | "poster_path" | "vote_average" | "release_date">

export type DiscoverArgs = {
    sortBy: string
    genres: number[]
    ratingMin: number
    ratingMax: number
    page: number
}

