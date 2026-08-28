import { create } from "zustand";

type SidebarStore = {
    isSidebarOpen: boolean;
    sidebarToggle: () => void;
    closeSidebar: () => void;
}

const useSidebarStore = create<SidebarStore>((set) => ({
    isSidebarOpen: true,

    sidebarToggle: () => {
        set((state) => ({
            isSidebarOpen: !state.isSidebarOpen,
        }))
    },

    closeSidebar: () => {
        set({
            isSidebarOpen: false,
        })
    },
}));

export default useSidebarStore;