import Skeleton from "@mui/material/Skeleton"
import s from "@/common/components/MoviesSection/ MoviesSection.module.css"

const SKELETON_COUNT = 6

type Props = {
    title: string
}

export const MoviesSectionSkeleton = ({ title }: Props) => (
    <section className={s.section} aria-busy="true">
        <div className={s.header}>
            <h2 className={s.title}>{title}</h2>
        </div>

        <div className={s.grid}>
            {Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <div key={i}>
                    <Skeleton
                        variant="rounded"
                        animation="wave"
                        sx={{ width: "100%", height: "auto", aspectRatio: "2 / 3" }}
                    />
                    <Skeleton width="80%" />
                    <Skeleton width="40%" />
                </div>
            ))}
        </div>
    </section>
)