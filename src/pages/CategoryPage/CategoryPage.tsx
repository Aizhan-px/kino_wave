import {NavLink, useParams, useSearchParams} from "react-router-dom"
import s from "./CategoryPage.module.css"
import { Pagination } from "@/common/components/Pagination/Pagination"
import {CATEGORIES, isCategory} from "@/features/movies/categories.ts";
import {MovieCard} from "@/common/components/MovieCard/MovieCard.tsx";
import {useMoviesByCategoryQuery} from "@/features/movies/moviesApi.ts";
import type { FavoriteMovie } from "@/features/movies/types";

export const CategoryPage = () => {
    const {category} = useParams()
    const [searchParams, setSearchParams] = useSearchParams();

    const validCategory = isCategory(category) ? category : undefined

    const rawPage = Number(searchParams.get('page'))
    const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1

    const {data, isLoading, isFetching, isError} = useMoviesByCategoryQuery(
        {category: validCategory!, page},
        {skip: !validCategory},
    )

    if (!validCategory) return <p>Category not found</p>

    const current = CATEGORIES.find((c) => c.value === validCategory)

    return (
        <div className={s.page}>
            <nav className={s.tabs} aria-label='Movie categories'>
                {CATEGORIES.map(({value, label}) => (
                    <NavLink
                        key={value}
                        to={`/category/${value}`}
                        className={({isActive}) => `${s.tab} ${isActive ? s.active : ''}`}
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>

            <h1>{current?.title}</h1>

            {isLoading}
            {isError && <p>Something went wrong</p>}

            {data && (
                <>
                    <div className={s.grid} style={{opacity: isFetching ? 0.6 : 1}}>
                        {data.results.map((movie: FavoriteMovie) => <MovieCard key={movie.id} movie={movie}  />)}
                    </div>

                    {data && (
                        <Pagination
                            page={page}
                            totalPages={data.total_pages}
                            onChange={(value)=> setSearchParams({ page: String(value) })}
                        />
                    )}
                </>
            )}
        </div>
    )
}