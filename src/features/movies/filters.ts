export const SORT_OPTIONS = [
    { value: 'popularity.desc', label: 'Popularity (Descending)' },
    { value: 'popularity.asc', label: 'Popularity (Ascending)' },
    { value: 'vote_average.desc', label: 'Rating (Descending)' },
    { value: 'vote_average.asc', label: 'Rating (Ascending)' },
    { value: 'primary_release_date.desc', label: 'Release Date (Newest First)' },
    { value: 'primary_release_date.asc', label: 'Release Date (Oldest First)' },
    { value: 'title.asc', label: 'Title (A–Z)' },
    { value: 'title.desc', label: 'Title (Z–A)' },
]

export const INITIAL_FILTERS = {
    sortBy: 'popularity.desc',
    genres: [] as number[],
    rating: [0, 10] as [number, number],
}