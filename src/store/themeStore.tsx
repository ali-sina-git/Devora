import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = 'dark' | 'light';

interface ThemeStore {
    theme: Theme;
    themeToggle: () => void;
}

const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            theme: "dark",

            themeToggle: () =>
                set((state) => ({
                    theme: state.theme === "dark" ? "light" : "dark",
                })),
        }),
        {
            name: "theme-storage",
        }

    )
)

export default useThemeStore;