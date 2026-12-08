import {useParams, useNavigate} from "react-router-dom";
import {useGetMoviesByIdQuery} from "@/features/movies/moviesApi.ts";
import {LinearProgress} from "@mui/material";
import s from "@/pages/MovieDetails/MovieDetailsPage.module.css"
import {IMAGE_BASE_URL} from "@/common/config/tmdb.ts";
import {MovieCast} from "@/pages/MovieCast/MovieCast.tsx";
import {SimilarMovies} from "@/pages/SimilarMovies/SimilarMovies.tsx";
import {useEffect} from "react";


export const MovieDetailsPage = () => {
    const {id} = useParams()
    const navigate = useNavigate()


    const movieId = Number(id)
    const isValid = Number.isSafeInteger(movieId) && movieId > 0

    const {data, isLoading, isError} = useGetMoviesByIdQuery(movieId, {skip: !isValid},)

    useEffect(() => {
        window.scrollTo({top: 0})
    }, [movieId])

    const handleBack = () => {
        navigate(-1)
    }

    if (!isValid) return <p>Movie not found</p>
    if (isLoading) return <LinearProgress/>
    if (isError || !data) {
        return <p>Something went wrong</p>
    }


    return (
        <div className={s.root}>
            <section className={s.hero}>
                <div >
                    <div className={s.page}>{data.poster_path ? (
                        <img className={s.poster} src={`${IMAGE_BASE_URL}/w300${data.poster_path}`} alt={`${data.title} poster`}/>) : (
                        <div className={s.noPoster}>No poster</div>)}

                        <div className={s.info}>
                            <h1>{data.title}  </h1>
                            <p> Runtime:   {data.runtime ? <span> ( {data.runtime} min ) </span> : null}</p>


                            {data.tagline && (<p className={s.tagline}>{data.tagline}</p>)}

                            <p>{data.release_date?.slice(0, 4) }
                                {data.vote_average != null && ` . ★ ${data.vote_average.toFixed(1)}`}
                            </p>

                            <ul className={s.genres}>{data.genres.map((genre) => (
                                <li  className={s.li} key={genre.id}>{genre.name}</li>))}
                            </ul>
                            <p>{data.overview || '\n' + 'Description not yet available.'}</p>
                        </div>
                        <button type="button" className={s.backButton} onClick={handleBack}>
                            ← Back
                        </button>
                    </div>

                </div>
                <MovieCast movieId={movieId}/>
                <SimilarMovies movieId={movieId}/>
            </section>
        </div>
    )
}
