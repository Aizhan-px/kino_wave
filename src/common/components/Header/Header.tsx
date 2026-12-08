import {NavLink, Link} from "react-router-dom";
import styles from "./Header.module.css";
import Brightness4Icon from "@mui/icons-material/Brightness4"
import LightModeIcon from "@mui/icons-material/LightMode"
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import {IconButton} from "@mui/material";
import type {ThemeMode} from "../../../features/theme/theme.ts";


const path = [
    {title: "Main", path: "/"},
    {title: "Category", path: "/category"},
    {title: "Filtered", path: "/filtered"},
    {title: "Search", path: "/search"},
    {title: "Favorites", path: "/favorites"},
];


type Props = {
    mode: ThemeMode
    onToggleTheme: () => void
}


export const Header = ({mode, onToggleTheme}: Props) => (
    <AppBar position="static" className={styles.header}>
        <Toolbar className={styles.container}>
            <Link to="/" className={styles.logo} aria-label="На главную">
                <span className={styles.logoText}> TMDB </span>
            </Link>

            <nav className={styles.nav}>
                {path.map(({title, path}) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        className={({isActive}) =>
                            `${styles.link} ${isActive ? styles.active : ""}`
                        }
                    >
                        {title}
                    </NavLink>
                ))}
            </nav>
            <IconButton
                color="inherit"
                onClick={onToggleTheme}
                aria-label="Переключить тему"
            >
                {mode === "light" ? <Brightness4Icon/> : <LightModeIcon/>}
            </IconButton>
        </Toolbar>
    </AppBar>
)
