'use client'

import ThemeButton from "../themeButton";
import Link from 'next/link'

const Header = () => {
    return (
        <header className="bg-(--header-background) w-full h-20 flex justify-center items-center shadow-md fixed z-10 ">
            <div className="w-[95%] flex justify-between items-center text-(--color-text-primary)">
                <div className="w-28">
                    <img src="/logo/DevoraLogo.png" alt="" className="h-10" />
                </div>
                <div className="flex gap-2 sm:gap-5">
                    <ThemeButton />
                    <Link href={'/login'}>
                        <button className="w-25 h-10 font-semibold border-(--button-primary) border rounded-md hover:bg-(--button-secondary-hover) text-(--text-primary) ">
                            Log in
                        </button>
                    </Link>
                    <button className="hidden xs:flex justify-center items-center w-35 h-10 font-semibold bg-(--button-primary) hover:bg-(--button-primary-hover) rounded-md text-white">Get Started</button>
                </div>
            </div>
        </header>
    )
}

export default Header;