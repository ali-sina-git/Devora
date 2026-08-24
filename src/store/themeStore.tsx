import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = 'dark' | 'light';

interface ThemeStore {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
}

const useThemeStore = create<ThemeStore>((set) => ({
    theme: "dark",

    setTheme: (theme) => set({ theme }),

    toggleTheme: () =>
        set((state) => ({
            theme: state.theme === "dark" ? "light" : "dark",
        })),
}))

export default useThemeStore;