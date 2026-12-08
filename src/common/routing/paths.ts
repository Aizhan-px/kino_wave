export const Path = {
    MainPage: '/',
    Category: '/category/:category',   // :  динамическая часть адреса.
    Favorites: '/favorites',
    SearchPage: '/search',
    Movie: '/movie/:id',
    Filtered: '/filtered',
    NotFound: '*'
} as const
