'use client'

import useSidebarStore from "@/src/store/sidebarStore";
import Link from "next/link";
import clsx from "clsx";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { GoProjectRoadmap } from "react-icons/go";
import { FaTasks } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { LiaTimesSolid } from "react-icons/lia";
import { useEffect, useState } from "react";

const Sidebar = () => {
    const { isSidebarOpen, closeSidebar } = useSidebarStore();

    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        const username = localStorage.getItem('username')
        setUsername(username);
    }, [])

    const linkArray = [
        { id: 1, title: 'Dashboard', href: '/dashboard', icon: <MdOutlineSpaceDashboard /> },
        { id: 2, title: 'Profile', href: `/profile/${username}`, icon: <CgProfile /> },
        { id: 3, title: 'Projects', href: '/projects', icon: <GoProjectRoadmap /> },
        { id: 4, title: 'Tasks', href: '/tasks', icon: <FaTasks /> },
        { id: 5, title: 'Settings', href: '/settings', icon: <IoSettingsOutline /> },
    ]
    const pathName = usePathname();

    return (
        <>
            {isSidebarOpen && (<div
                className="fixed inset-0 bg-black/50 md:hidden"
                onClick={closeSidebar}
            />)}
            <aside className={clsx("h-screen absolute md:sticky z-50 top-0 w-70 bg-(--surface-secondary) transition-transform duration-300n border-r border-(--border) p-5 flex flex-col justify-between -translate-x-full md:translate-x-0",
                {
                    "translate-x-0": isSidebarOpen,
                    "-translate-x-full": !isSidebarOpen,
                }
            )}
            >
                <div className="flex flex-col gap-10">
                    <div className="flex items-center justify-between w-full">
                        <h1 className="text-(--text-primary) text-2xl ">Devora</h1>
                        <button onClick={closeSidebar} className="md:hidden">
                            <LiaTimesSolid className="w-5 h-5 text-(--text-primary)" />
                        </button>
                    </div>
                    <nav className="flex flex-col gap-2">
                        {linkArray.map((linkItem) => {
                            const isActive = pathName === linkItem.href || pathName.startsWith(linkItem.href);
                            return (
                                <Link key={linkItem.id} href={linkItem.href} className={clsx("w-full h-10 flex items-center gap-2 rounded-lg p-2 hover:bg-(--button-primary-hover)/10",
                                    {
                                        'bg-(--primary)/15 text-(--text-primary)': isActive,
                                        'text-(--text-secondary)': !isActive,
                                    }
                                )}>
                                    {linkItem.icon}
                                    {linkItem.title}
                                </Link>
                            )
                        })}
                    </nav>
                </div>
                <div className="h-15 w-full flex items-center gap-2 p-5 bg-(--background-secondary) rounded-2xl border border-(--border-secondary)">
                    <img src="/kk" alt="user-pic" className="w-10 h-10 rounded-[50%]" />
                    <div>
                        <p className="text-(--text-primary)">name</p>
                        <p className="text-(--text-secondary)">email</p>
                    </div>
                </div>
            </aside>
        </>
    )
}

export default Sidebar;