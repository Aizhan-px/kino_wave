import {useGetSimilarMoviesQuery} from "@/features/movies/moviesApi.ts";
import {MoviesSectionSkeleton} from "@/common/components/MoviesSection/MoviesSectionSkeleton.tsx";
import {MoviesSection} from "@/common/components/MoviesSection/MoviesSection.tsx";

export  const SimilarMovies = ({ movieId }: { movieId: number }) => {
    const { data, isLoading, isError } = useGetSimilarMoviesQuery(movieId)

    if (isLoading) return <MoviesSectionSkeleton title='Похожие фильмы' />
    if (isError || !data) return <p>Не удалось загрузить похожие фильмы</p>

    return <MoviesSection title='Похожие фильмы' movies={data.results.slice(0, 6)} />
}