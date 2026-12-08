import { fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query"
import { setAppError } from "@/app/app-slice"

const tmdbBaseQuery = fetchBaseQuery({
    baseUrl: "https://api.themoviedb.org/3/",
    prepareHeaders: (headers) => {
        headers.set("Authorization", `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`)
        return headers
    },
})

const getErrorMessage = (error: FetchBaseQueryError): string => {
    switch (error.status) {
        case "FETCH_ERROR":
            return "Network error. Check your internet connection."
        case "TIMEOUT_ERROR":
            return "The request took too long. Try again."
        case "PARSING_ERROR":
            return "Unexpected response from the server."
        case 401:
            return "Invalid API token. Check your access token."
        case 404:
            return "404 Requested resource was not found."
        case 429:
            return "Too many requests. Please wait a moment."
        default:
            if (typeof error.status === "number" && error.status >= 500) {
                return "Server error. Please try again later."
            }
            return "Something went wrong."
    }
}

export const baseQueryWithErrorHandling: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    const result = await tmdbBaseQuery(args, api, extraOptions)

    if (result.error) {
        api.dispatch(setAppError({ error: getErrorMessage(result.error) }))
    }

    return result
}