import { FaGithub } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";

const Footer = () => {
    return (
        <div className="w-full h-80 flex flex-col justify-center items-center bg-(--header-background) mt-10 shadow-2xl">
            <div className="w-[95%] flex flex-col gap-2 items-center">
                <div className="w-full flex items-center justify-between">
                    <div className="flex flex-col gap-5 text-(--text-primary)">
                        <h1 className="text-3xl">
                            Devora
                        </h1>
                        <h2 className="text-2xl">
                            Your code, Your journey, Your <span className="text-(--primary)">Devora</span>.
                        </h2>
                        <p className="text-(--text-secondary) text-lg">
                            Everything you need to manage and grow your github world.
                        </p>
                    </div>
                    <img src="/images/footer.png" alt="" className="w-110 hidden lg:flex" />
                </div>
                <div className="w-full h-0.5 bg-(--text-primary)/10"></div>
                <div className="flex flex-col lg:flex-row max-lg:gap-5 justify-between items-center w-full">
                    <p className="text-(--text-secondary)">2026 Devora</p>
                    <div className="lg:pl-10 flex items-center gap-10 lg:border-l border-(--text-primary)/10 h-10 text-(--text-secondary)">
                        <FaGithub className="w-7 h-7"/>
                        <FaTwitter className="w-7 h-7"/>
                        <IoLogoLinkedin className="w-7 h-7"/>
                        <MdOutlineMailOutline className="w-7 h-7"/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;