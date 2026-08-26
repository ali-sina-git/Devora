'use client'

import useThemeStore from "../store/themeStore";
import { IoMoonSharp } from "react-icons/io5";
import { FaSun } from "react-icons/fa";

const ThemeButton = () => {
    const theme = useThemeStore((state) => state.theme);
    const themeToggle = useThemeStore((state) => state.themeToggle);

    return (
        <button onClick={themeToggle} className="h-10 w-10 rounded-[50%] flex justify-center items-center bg-(--button-primary)/30 text-(--text-primary) active:animate-spin transition active:delay-1000 transition-normal ">
            {theme === "dark" ? <IoMoonSharp className="w-5 h-5"/> : <FaSun className="w-5 h-5"/>}
        </button>
    )
}

export default ThemeButton;