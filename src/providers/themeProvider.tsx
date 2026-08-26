"use client";

import { useEffect } from "react";
import useThemeStore from "../store/themeStore";

const ThemeProvider = ({ children, }: { children: React.ReactNode; }) => {
    const theme = useThemeStore((state) => state.theme);

    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove("light", "dark");
        html.classList.add(theme);
    }, [theme]);

    return <>{children}</>;
}

export default ThemeProvider;