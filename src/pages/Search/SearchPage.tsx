//
// import { useSearchParams } from "react-router-dom"
// import { Pagination } from "@/common/components/Pagination/Pagination"
// import { SearchInput } from "./SearchInput"
// import { MovieCard } from "@/common/components/MovieCard/MovieCard"
// import { useSearchMoviesQuery } from "@/features/movies/moviesApi"
// import s from "./Search.module.css"
// import {ArrowUpward} from "@mui/icons-material";
// import { keyframes } from '@mui/system';
//
// export const SearchPage = () => {
//     const [searchParams, setSearchParams] = useSearchParams()
//     const query = searchParams.get("query") ?? ""
//
//     const rawPage = Number(searchParams.get("page"))
//     const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1
//
//     const { data, isLoading, isFetching, isError } = useSearchMoviesQuery(
//         { query, page },
//         { skip: !query },
//     )
//
//     const bounceAnimation = keyframes` 0%, 100% {transform: translateY(0);} 50% {transform: translateY(-6px);`;
//
//     return (
//         <div className={s.page}>
//             <div className={s.search}>
//                 <SearchInput key={query} initialValue={query} onClear={() => setSearchParams({})}/>
//             </div>
//
//             {!query && (
//                 <div className={s.empty}>
//                     <ArrowUpward
//                         color="info"
//                         sx={{
//                             animation: `${bounceAnimation} 1.5s infinite ease-in-out`,
//                             "@media (prefers-reduced-motion: reduce)": { animation: "none" },
//                         }}
//                     />
//                     <h1>Find your next movie</h1>
//                     <p>Enter a title in the search field above to get started.</p>
//
//                 </div>
//             )}
//
//             {isLoading && <p>Loading...</p>}
//             {isError && <p>Something went wrong</p>}
//
//             <div className={s.grid} style={{ opacity: isFetching ? 0.6 : 1 }}>
//                 {data?.results.map((movie) => (
//                     <MovieCard key={movie.id} movie={movie} />
//                 ))}
//             </div>
//
//             {data && (<Pagination
//                     page={page}
//                     totalPages={data.total_pages}
//                     onChange={(value)   => setSearchParams({ query, page: String(value) })} />
//             )}
//         </div>
//     )
// }
import { useSearchParams } from "react-router-dom"
import ArrowUpward from "@mui/icons-material/ArrowUpward"
import { keyframes } from "@mui/material/styles"
import { SearchInput } from "./SearchInput"
import { MovieCard } from "@/common/components/MovieCard/MovieCard"
import { Pagination } from "@/common/components/Pagination/Pagination"
import { useSearchMoviesQuery } from "@/features/movies/moviesApi"
import s from "./Search.module.css"
import { EmptyState } from "@/common/components/EmptyState/EmptyState"

const bounceAnimation = keyframes`
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
`

export const SearchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const query = searchParams.get("query") ?? ""

    const rawPage = Number(searchParams.get("page"))
    const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1

    const { data, isLoading, isFetching, isError } = useSearchMoviesQuery(
        { query, page },
        { skip: !query },
    )

    return (
        <div className={s.page}>
            <div className={s.search}>
                <SearchInput key={query} initialValue={query} onClear={() => setSearchParams({})} />
            </div>

            {!query && (
                <EmptyState
                    icon={
                        <ArrowUpward
                            color="info"
                            sx={{
                                animation: `${bounceAnimation} 1.5s infinite ease-in-out`,
                                "@media (prefers-reduced-motion: reduce)": { animation: "none" },
                            }}
                        />
                    }
                    title="Enter a movie title to start searching"
                    description="Use the search field above to find your next movie."
                />
            )}

            {isLoading && <p>Loading...</p>}
            {isError && <p>Something went wrong</p>}

            {query && data && !data.results.length && (
                <EmptyState
                    title={`No matches found for "${query}"`}
                    description="Check the spelling or try a different title."
                />
            )}

            <div className={s.grid} style={{ opacity: isFetching ? 0.6 : 1 }}>
                {data?.results.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {data && (
                <Pagination
                    page={page}
                    totalPages={data.total_pages}
                    onChange={(value) => setSearchParams({ query, page: String(value) })}
                />
            )}
        </div>
    )
}