import s from "@/common/components/PageNotFound/PageNotFound.module.css"
import { Link } from "react-router-dom"
// import {}
export const PageNotFound = () => {
    return (
        <div className={s.container}>
            <div className={s.content}>
                <span className={s.label}>OOPS! SOMETHING WENT WRONG</span>

                <h1 className={s.code}>404   </h1>

                <h2 className={s.title}>Page not found</h2>

                <p className={s.description}>
                    Looks like this movie has disappeared.
                    The page you're looking for doesn't exist.
                </p>

                <Link to="/" className={s.link}>
                    <span>Back to home</span>
                    <span className={s.arrow}>→</span>
                </Link>
            </div>

            <div className={s.decoration}>404</div>
        </div>
    )
}