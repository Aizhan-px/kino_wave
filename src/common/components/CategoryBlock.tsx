
import {useMoviesByCategoryQuery} from "@/features/movies/moviesApi.ts";
import {MoviesSectionSkeleton} from "@/common/components/MoviesSection/MoviesSectionSkeleton.tsx";
import {MoviesSection} from "@/common/components/MoviesSection/MoviesSection.tsx";
import type {MovieCategory} from "@/features/movies/types.ts";


type Props = {
    category: MovieCategory
    title: string
}

const CategoryBlock = ({ category, title }: Props) => {
    const { data, isLoading, isError } = useMoviesByCategoryQuery({ category, page: 1 })

    if (isLoading) return <MoviesSectionSkeleton title={title} />
    if (isError || !data) return <p>Something went wrong</p>

    return (
        <MoviesSection
            title={title}
            movies={data.results.slice(0, 6)} //Todo здесь уыели
            viewMoreTo={`/category/${category}`}
        />
    )
}
export default CategoryBlock