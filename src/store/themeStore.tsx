import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeStore {
    theme: 'dark' | 'light';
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