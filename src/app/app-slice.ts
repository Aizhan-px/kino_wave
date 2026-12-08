import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type {ThemeMode} from "@/features/theme/theme.ts";



type AppState = {
    theme: ThemeMode
    error: string | null
}

const getInitialTheme = (): ThemeMode => {
    try {
        return localStorage.getItem("theme") === "dark" ? "dark" : "light"
    } catch {
        return "light"
    }
}

const initialState: AppState = {
    theme: getInitialTheme(),
    error: null,
}

const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === "light" ? "dark" : "light"
        },
        setAppError: (state, action: PayloadAction<{ error: string | null }>) => {
            state.error = action.payload.error
        },
    },
    selectors: {
        selectTheme: (state) => state.theme,
        selectAppError: (state) => state.error,
    },
})

export const { toggleTheme, setAppError } = appSlice.actions
export const { selectTheme, selectAppError } = appSlice.selectors
export default appSlice.reducer