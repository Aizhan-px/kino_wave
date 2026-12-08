import { configureStore } from "@reduxjs/toolkit"
import appReducer from "./app-slice"
import { baseApi } from "@/app/baseApi"
import { FAVORITES_KEY, favoritesReducer } from "@/features/favorites/favorites-slice"

const THEME_KEY = "theme"

const store = configureStore({
    reducer: {
        app: appReducer,
        favorites: favoritesReducer,
        [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(baseApi.middleware),
})

let prevFavorites = store.getState().favorites.items
let prevTheme = store.getState().app.theme


store.subscribe(() => {

    const { favorites, app } = store.getState()

    if (favorites.items !== prevFavorites) {
        prevFavorites = favorites.items
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.items))
        } catch {
            // не сохранилось, не критично
        }
    }

    if (app.theme !== prevTheme) {
        prevTheme = app.theme
        try {
            localStorage.setItem(THEME_KEY, app.theme)
        } catch {
            // не сохранилось, не критично
        }
    }
})

export default store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


