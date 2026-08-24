'use client'

import useThemeStore from "../store/themeStore";

const ThemeButton = () => {
    const theme = useThemeStore((state) => state.theme);
    const themeTpggle = useThemeStore((state) => state.toggleTheme);

    return (
        <button onClick={themeTpggle}>
            {theme === "dark" ? "🌙" : "☀️"}
        </button>
    )
}

export default ThemeButton;