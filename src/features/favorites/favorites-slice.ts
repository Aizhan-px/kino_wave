import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type {FavoriteMovie} from "../movies/types"


export const FAVORITES_KEY = "favorites"

const loadFavorites = (): FavoriteMovie[] => {
    try {
        const raw = localStorage.getItem(FAVORITES_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

export const favoritesSlice = createSlice({
    name: "favorites",
    initialState: { items: loadFavorites() },
    reducers: {
        toggleFavorite: (state, action: PayloadAction<FavoriteMovie>) => {
            const index = state.items.findIndex((m) => m.id === action.payload.id)
            if (index === -1) state.items.push(action.payload)
            else state.items.splice(index, 1)
        },
    },
    selectors: {
        selectFavorites: (state) => state.items,
        selectIsFavorite: (state, id: number) => state.items.some((m) => m.id === id),
    },
})

export const { toggleFavorite } = favoritesSlice.actions
export const { selectFavorites, selectIsFavorite } = favoritesSlice.selectors
export const favoritesReducer = favoritesSlice.reducer