'use client'

import useSidebarStore from "../store/sidebarStore";
import { MdMenu } from "react-icons/md";

const SidebarButton = () => {
    const { sidebarToggle } = useSidebarStore();

    return (
        <button onClick={sidebarToggle}>
            <MdMenu className="w-7 h-7 text-(--text-primary)"/>
        </button>
    )
}

export default SidebarButton;