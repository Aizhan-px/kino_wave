import {useGetMovieCreditsQuery} from "@/features/movies/moviesApi.ts";
import {CircularProgress} from "@mui/material";
import {CastSection} from "@/pages/MovieCast/CastSection.tsx";

export const MovieCast = ({ movieId }: { movieId: number }) => {
    const { data, isLoading, isError } = useGetMovieCreditsQuery(movieId)

    if (isLoading) return <CircularProgress />
    if (isError || !data) return <p>Не удалось загрузить актёров</p>

    return <CastSection cast={data.cast} />
}