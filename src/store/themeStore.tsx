import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = 'dark' | 'light';

interface ThemeStore {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    themeToggle: () => void;
}

const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            theme: "dark",

            setTheme: (theme) => set({ theme }),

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