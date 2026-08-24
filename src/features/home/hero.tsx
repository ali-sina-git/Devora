import { IoMdArrowForward } from "react-icons/io";
import { GoShieldCheck } from "react-icons/go";
import { IoLogoGithub } from "react-icons/io5";
import { FaCode } from "react-icons/fa6";

const Hero = () => {
    return (
        <div className="w-full flex flex-col items-center gap-1">
            <div className="w-[95%] flex justify-between items-center">
                <div className="w-120 flex flex-col gap-10 text-(--color-text-primary)">
                    <h1 className="font-semibold text-[54px] w-full leading-tight">
                        Manage your
                        developer journey
                        <span className="text-(--color-primary-border)"> in one place.</span>
                    </h1>
                    <p className="text-xl w-full text-(--color-text-secondary) leading-relaxed">
                        Devora helps you unify your GitHub activity,
                        projects, skills and tasks so you can focus
                        on building amazing things.
                    </p>
                    <div className="flex gap-5">
                        <button className="flex gap-2 items-center justify-center w-52 h-12 bg-linear-to-r from-(--color-primary-start) to-(--color-primary-end) hover:bg-linear-to-r hover:from-(--color-primary-hover-start) hover:to-(--color-primary-hover-end) rounded-md text-white">
                            Get Started for Free
                            <IoMdArrowForward className="w-5 h-5" />
                        </button>
                        <button className="w-35 h-12 border-(--color-primary-border) border rounded-md hover:bg-gray-400/9 ">
                            Learn More
                        </button>
                    </div>
                </div>
                <div className="w-210">
                    <img src="/images/hero.png" alt="" className="rounded-2xl" />
                </div>
            </div>
            <div className="w-[95%] flex gap-12">
                <div className="flex gap-3 items-center">
                    <IoLogoGithub className="text-(--color-text-primary) w-6 h-6" />
                    <p className="text-(--color-text-primary)">GitHub integration</p>
                </div>
                <div className="flex gap-3 items-center">
                    <GoShieldCheck className="text-green-700 w-6 h-6" />
                    <p className="text-(--color-text-primary)">Secure & Privet</p>
                </div>
                <div className="flex gap-2 items-center">
                    <FaCode className="text-(--color-text-primary) w-6 h-6" />
                    <p className="text-(--color-text-primary)">Developer Focused</p>
                </div>
            </div>
        </div>
    )
}

export default Hero;