import { useState, type SubmitEvent } from "react"
import { useNavigate } from "react-router-dom"
import { useSearchMoviesQuery } from "@/features/movies/moviesApi"
import { useDebounce } from "@/common/hooks/useDebounce"
import s from "./SearchInput.module.css"

type Props = {
    initialValue?: string
    onClear?: () => void
}

export const SearchInput = ({ initialValue = "", onClear }: Props) => {
    const [value, setValue] = useState(initialValue)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    const trimmed = value.trim()
    const debounced = useDebounce(trimmed, 300)

    const { data } = useSearchMoviesQuery(
        { query: debounced, page: 1 },
        { skip: debounced.length < 2 },
    )

    const movies = data?.results.slice(0, 6) ?? []
    const isCurrentQuery = trimmed === debounced

    const handleSearch = (title: string) => {
        const query = title.trim()
        if (!query) return

        setValue(query)
        setOpen(false)
        navigate(`/search?query=${encodeURIComponent(query)}`)
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        handleSearch(value)
    }

    return (
        <form className={s.form} onSubmit={handleSubmit}>
            <div className={s.inputWrapper}>
                <input
                    className={s.input}
                    type="search"
                    value={value}
                    autoComplete="off"
                    onFocus={() => setOpen(true)}
                    onBlur={() => setOpen(false)}
                    onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                    onChange={(e) => {
                        const next = e.target.value
                        setValue(next)
                        setOpen(true)
                        if (!next) onClear?.()   // крестик или Backspace до пустого поля
                    }}
                    placeholder="Enter a movie title to start searching"
                />

                {open && isCurrentQuery && movies.length > 0 && (
                    <ul className={s.dropdown}>
                        {movies.map((movie) => (
                            <li
                                key={movie.id}
                                className={s.item}
                                onMouseDown={() => handleSearch(movie.title)}
                            >
                                {movie.title}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <button className={s.button} type="submit" disabled={!trimmed}>
                Search
            </button>
        </form>
    )
}