
import { useDispatch, useSelector } from "react-redux"
import { ThemeProvider } from "@mui/material/styles"
import {CssBaseline, LinearProgress} from "@mui/material"
import s from "@/app/ui/App.module.css";
 import type { RootState, AppDispatch } from "./store.ts"
import {toggleTheme} from "./app-slice.ts";
import {Footer} from "@/common/components/Footer/Footer.tsx";
import {Header} from "@/common/components";
import {Routing} from "@/common/routing";
import {getTheme} from "@/features/theme";
import {useGlobalLoading} from "@/common/hooks/useGlobalLoading.ts";
import {ErrorSnackbar} from "@/app/ErrorSnackbar.tsx";

export const App = () => {
    const isGlobalLoading = useGlobalLoading()
    const dispatch = useDispatch<AppDispatch>()

    const mode = useSelector(
        (state: RootState) => state.app.theme
    )

    const theme = getTheme(mode)

    const handleToggleTheme = () => {
        dispatch(toggleTheme())
    }

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Header mode={mode} onToggleTheme={handleToggleTheme}/>
            {isGlobalLoading && <LinearProgress />}
            <div className={s.layout}>
                <Routing />
            </div>
            <ErrorSnackbar />
            <Footer />
        </ThemeProvider>

    )
}

export default App