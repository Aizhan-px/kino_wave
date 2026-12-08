import { useState } from 'react'
import {HeroSection} from "@/common/components/HeroSection/HeroSection.tsx";
import {SearchInput} from "@/pages/Search/SearchInput.tsx";
import CategoryBlock from "@/common/components/CategoryBlock.tsx";
import {IMAGE_BASE_URL} from "@/common/config/tmdb.ts";
import {CATEGORIES} from "@/features/movies/categories.ts";
import {useMoviesByCategoryQuery} from "@/features/movies/moviesApi.ts";


export const MainPage = () => {
    const [seed] = useState(() => Math.random())
    const { data  } = useMoviesByCategoryQuery({ category: 'popular', page: 1 })

    const candidates = data?.results.filter((m) => m.backdrop_path) ?? []
    const movie = candidates.length
        ? candidates[Math.floor(seed * candidates.length)]
        : undefined

    const backgroundUrl = movie?.backdrop_path
        ? `${IMAGE_BASE_URL}/w1280${movie.backdrop_path}`
        : undefined
    return (
        <>
            <HeroSection backgroundUrl={backgroundUrl}>
                    <SearchInput />
            </HeroSection>
            {CATEGORIES.map(({ value, title }) => (
                <CategoryBlock key={value} category={value} title={title} />
            ))}
        </>
    )
}