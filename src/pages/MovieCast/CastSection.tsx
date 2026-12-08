import {IMAGE_BASE_URL} from "@/common/config/tmdb.ts";
import s from "@/pages/MovieCast/CastSection.module.css"
import type {CastMember} from "@/features/movies/schemas.ts";
export const CastSection = ({ cast }: { cast: CastMember[] }) => (
    <section className={s.section}>
        <h2>Starring </h2>
        <ul className={s.list}>
            {cast.slice(0, 6).map((actor) => (
                <li key={actor.credit_id} className={s.item}>
                    {actor.profile_path ? (
                        <img
                            className={s.photo}
                            src={
                                actor.profile_path
                                    ? `${IMAGE_BASE_URL}/w185${actor.profile_path}`
                                    : 'https://placehold.co'
                            }
                            alt={actor.name}
                            loading="lazy"
                        />
                    ) : (
                        <div className={s.noPhoto}> NO FOTO </div>
                    )}
                    <p className={s.name}>{actor.name}</p>
                    <p className={s.character}>{actor.character}</p>
                </li>
            ))}
        </ul>
    </section>
)