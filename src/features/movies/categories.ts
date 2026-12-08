import type { MovieCategory } from './types'

export const CATEGORIES: { value: MovieCategory; label: string; title: string }[] = [
    { value: 'popular', label: 'Popular', title: 'Popular Movies' },
    { value: 'top_rated', label: 'Top Rated', title: 'Top Rated Movies' },
    { value: 'upcoming', label: 'Upcoming', title: 'Upcoming Movies' },
    { value: 'now_playing', label: 'Now Playing', title: 'Now Playing Movies' },
]

export const isCategory = (value: string | undefined): value is MovieCategory =>
    CATEGORIES.some((c) => c.value === value)