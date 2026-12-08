import {Link} from "react-router-dom"
import s from "./MovieCard.module.css"
import type {FavoriteMovie} from "@/features/movies/types.ts";
import FavoriteIcon from "@mui/icons-material/Favorite"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import {selectIsFavorite, toggleFavorite} from "@/features/favorites/favorites-slice.ts";
import {useAppDispatch, useAppSelector} from "@/common/config/hooks/hooks.ts";
import {IMAGE_BASE_URL} from "@/common/config/tmdb.ts";

export const MovieCard = ({ movie }: { movie: FavoriteMovie }) => {
    const dispatch = useAppDispatch()
    const isFavorite = useAppSelector((state) => selectIsFavorite(state, movie.id))
    const year = movie.release_date?.slice(0, 4)

    const handleToggle = () =>
        dispatch(toggleFavorite({ id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
                release_date: movie.release_date,
            }),
        )

    return (
        <div className={s.card}>
            <Link to={`/movie/${movie.id}`} className={s.link}>
                {movie.poster_path ? (
                    <img
                        className={s.poster}
                        src={`${IMAGE_BASE_URL}/w342${movie.poster_path}`}
                        alt={movie.title}
                        loading="lazy"
                    />
                ) : (
                    <div className={s.noPoster}>
                        Нет постера
                    </div>
                )}

                <div className={s.info}>
                    <h3 className={s.title}>{movie.title}</h3>
                    <p className={s.meta}>{year} · ★ {movie.vote_average.toFixed(1)}</p>
                </div>
            </Link>

            <button
                type="button"
                className={`${s.favorite} ${isFavorite ? s.active : ""}`}
                onClick={handleToggle}
                aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
                aria-pressed={isFavorite}
            >
                {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </button>


        </div>
    )
}
