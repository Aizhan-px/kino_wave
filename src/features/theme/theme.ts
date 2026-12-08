
import { createTheme } from "@mui/material/styles"

export type ThemeMode = "light" | "dark"

export const getTheme = (themeMode: ThemeMode) => {
    const isDark = themeMode === "dark"

    const bar = {
        bg: isDark ? "rgb(34,171,159)" : "#008000",
        text: "#F1F5F9",
        textMuted: isDark ? "#AAB7C4" : "#B8C7D6",
    }

    return createTheme({
        cssVariables: true,
        typography: {
            fontFamily: [
                "-apple-system",
                "BlinkMacSystemFont",
                '"Segoe UI"',
                "Roboto",
                '"Helvetica Neue"',
                "Arial",
                "sans-serif",
            ].join(","),
        },
        palette: {
            mode: themeMode,
            primary: { main: "#01b4e4", contrastText: "#FFFFFF" },
            secondary: { main: "#92dca6", contrastText: "#032541" },
            background: {
                default: isDark ? "#01222C" : "#F2F6F4",
                paper: isDark ? "#19232D" : "#FFFFFF",
            },
            text: {
                primary: isDark ? "#F1F5F9" : "#19232D",
                secondary: isDark ? "#bdc4cb" : "#f3f323",
            },
            divider: isDark ? "#2B3946" : "#D2DBE4",
        },
        shape: { borderRadius: 10 },
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    // переменные для твоих CSS Modules
                    ":root": {
                        "--bar-bg": bar.bg,
                        "--bar-text": bar.text,
                        "--bar-text-muted": bar.textMuted,
                    },
                    body: { transition: "background-color 0.3s ease, color 0.3s ease" },
                },
            },
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundColor: bar.bg,
                        color: bar.text,
                        backgroundImage: "none",
                        boxShadow: "none",
                        transition: "background-color 0.3s ease, color 0.3s ease",
                    },
                },
            },
        },
    })
}