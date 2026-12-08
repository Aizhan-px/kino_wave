import {useState} from "react";
import {
    useDiscoverMoviesQuery, useGetGenresQuery,
} from "@/features/movies/moviesApi.ts";
import {Slider} from "@mui/material";
import {MovieCard} from "@/common/components/MovieCard/MovieCard.tsx";
import s from "@/pages/FilteredPage/filteredPage.module.css"
import {INITIAL_FILTERS, SORT_OPTIONS} from "@/features/movies/filters.ts";
import {useDebounce} from "@/common/hooks/useDebounce.ts";
import {Pagination} from "@/common/components/Pagination/Pagination"

export const FilteredPage = () => {
    const [filters, setFilters] = useState(INITIAL_FILTERS)
    const [page, setPage] = useState(1)

    const debouncedRating = useDebounce(filters.rating, 200)

    const {data, isLoading, isFetching, isError} = useDiscoverMoviesQuery({
        sortBy: filters.sortBy,
        genres: filters.genres,
        ratingMin: debouncedRating[0],
        ratingMax: debouncedRating[1],
        page,
    })

    const {data: genresData} = useGetGenresQuery()

    const changeFilters = (changes: Partial<typeof INITIAL_FILTERS>) => {
        setFilters((prev) => ({...prev, ...changes}))
        setPage(1)
    }

    const toggleGenre = (id: number) =>
        changeFilters({
            genres: filters.genres.includes(id)
                ? filters.genres.filter((g) => g !== id)
                : [...filters.genres, id],
        })
    const reset = () => {
        setFilters(INITIAL_FILTERS)
        setPage(1)
    }

    return (
        <div className={s.page}>
            <aside className={s.sidebar}>
                <select
                    className={s.selectFilter}
                    id="filters"
                    value={filters.sortBy}
                    onChange={(e) =>
                        changeFilters({sortBy: e.target.value})}>
                    {SORT_OPTIONS.map((o) =>
                        <option
                            key={o.value}
                            value={o.value}>{o.label}
                        </option>
                    )}
                </select>

                <Slider value={filters.rating} min={0} max={10} step={0.1} valueLabelDisplay='auto'
                        onChange={(_, v) => changeFilters({rating: v as [number, number]})}
                />

                <div className={s.genres}>
                    {genresData?.genres.map((g) => (
                        <button key={g.id} type='button' aria-pressed={filters.genres.includes(g.id)}
                                className={`${s.genre} ${filters.genres.includes(g.id) ? s.active : ''}`}
                                onClick={() => toggleGenre(g.id)}>
                            {g.name}
                        </button>
                    ))}
                </div>

                <button type='button' onClick={reset} className={s.button}>Clear filters</button>
            </aside>

            <section className={s.results}>
                {isLoading}
                {isError && <p>Something went wrong</p>}
                {data && !data.results.length && <p>No movies found</p>}

                {data && (
                    <>
                        <div
                            className={s.grid}
                            style={{opacity: isFetching ? 0.6 : 1}}>
                            {data.results.map((m) => <MovieCard key={m.id} movie={m}/>)}
                        </div>
                        {data && (
                            <Pagination  page={page} totalPages={data.total_pages}
                                        onChange={setPage}/>
                        )}
                    </>
                )}
            </section>
        </div>
    )
}