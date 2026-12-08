import {MovieCard} from "@/common/components/MovieCard/MovieCard.tsx";
import {selectFavorites} from "@/features/favorites/favorites-slice.ts";
import s from "@/features/favorites/favorits.module.css";
import {useAppSelector} from "@/common/config/hooks/hooks.ts";
import {EmptyState} from "@/common/components/EmptyState/EmptyState.tsx";

const Favorites = () => {
    const favorites = useAppSelector(selectFavorites)

    return (
        <div className={s.page}>
            <h1>Favorites</h1>

            {favorites.length === 0 ? (
                <EmptyState
                    title="No favorite movies yet"
                    description="Tap the heart on any movie card to save it here."
                    actionTo="/"
                    actionLabel="Choose your favorite movie"
                />
            ) : (
                <div className={s.grid}>
                    {favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    )
}
export default Favorites