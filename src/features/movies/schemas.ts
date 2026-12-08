import { z } from "zod"

export const genreSchema = z.object({
    id: z.number(),
    name: z.string()
})

export const movieSchema = z.object({
    id: z.number(),
    title: z.string(),
    overview: z.string().optional(),
    backdrop_path: z.string().nullable(),
    poster_path: z.string().nullable(),
    release_date: z.string().optional(),
    vote_average: z.number(),
})

export const moviesResponseSchema = z.object({
    page: z.number(),
    results: z.array(movieSchema),
    total_pages: z.number(),
    total_results: z.number(),
})

export const movieDetailsSchema = movieSchema.extend({
    runtime: z.number().nullable(),
    tagline: z.string().optional(),
    genres: z.array(genreSchema),
})

export const castMemberSchema = z.object({
    credit_id: z.string(),
    name: z.string(),
    character: z.string(),
    profile_path: z.string().nullable(),
})

export const creditsResponseSchema = z.object({
    id: z.number(),
    cast: z.array(castMemberSchema),
})

export const genresResponseSchema = z.object({ genres: z.array(genreSchema) })

export type Genre = z.infer<typeof genreSchema>
export type Movie = z.infer<typeof movieSchema>
export type MoviesResponse = z.infer<typeof moviesResponseSchema>
export type MovieDetails = z.infer<typeof movieDetailsSchema>
export type CastMember = z.infer<typeof castMemberSchema>
export type CreditsResponse = z.infer<typeof creditsResponseSchema>
export type GenresResponse = z.infer<typeof genresResponseSchema>
