'use client'

import Sidebar from "@/src/components/layout/sidebar";
import SidebarButton from "@/src/components/sidebarButton";
// import { usePathname } from "next/navigation";

const DashboardLayout = ({ children, }: { children: React.ReactNode }) => {
    return (
        <div className="flex flex-col md:flex-row justify-between">
            <div className="w-full h-20 bg-(--header-background) md:hidden flex justify-center items-center">
                <div className="w-[95%] flex items-center">
                    <SidebarButton />
                </div>
            </div>
            <Sidebar />
            <div className="p-5">
                <div className="w-260">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default DashboardLayout;