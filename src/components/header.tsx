'use client'

import ThemeButton from "./themeButton"

const Header = () => {
    return (
        <header className="bg-(--color-surface) w-full h-20 flex justify-center items-center shadow-md fixed ">
            <div className="w-[95%] flex justify-between items-center text-(--color-text-primary)">
                <div className="w-30">
                    <img src="/logo/DevoraLogo.png" alt=""/>
                </div>
                <div className="flex gap-5">
                    <ThemeButton />
                    <button className="w-25 h-10 border-(--color-primary-border) border rounded-md hover:bg-gray-400/9 ">Log in</button>
                    <button className="w-35 h-10 bg-linear-to-r from-(--color-primary-start) to-(--color-primary-end) hover:bg-linear-to-r hover:from-(--color-primary-hover-start) hover:to-(--color-primary-hover-end) rounded-md">Get Started</button>
                </div>
            </div>
        </header>
    )
}

export default Header;