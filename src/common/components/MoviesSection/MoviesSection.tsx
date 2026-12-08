import {Link} from "react-router-dom"
import {MovieCard} from "../MovieCard/MovieCard"
import s from "@/common/components/MoviesSection/ MoviesSection.module.css"
import type {Movie} from "@/features/movies/schemas.ts";


type Props = {
    title: string
    movies: Movie[]
    viewMoreTo?: string
}

export const MoviesSection = ({title, movies, viewMoreTo}: Props) => (
    <section className={s.section}>
        <div className={s.header}>
            <h2 className={s.title}>{title}</h2>
            {viewMoreTo && <Link to={viewMoreTo} className={s.button}>View More</Link>}
        </div>

        <div className={s.grid}>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie}/>
            ))}
        </div>

    </section>
)