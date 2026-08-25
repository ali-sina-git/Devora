import { IoMdArrowForward } from "react-icons/io";
import { GoShieldCheck } from "react-icons/go";
import { IoLogoGithub } from "react-icons/io5";
import { FaCode } from "react-icons/fa6";

const Hero = () => {
    return (
        <div className="w-full flex flex-col items-center">
            <div className="w-[95%] flex flex-col md:flex-row md:justify-between items-center">
                <div className="w-full max-md:items-center text-center md:text-left md:w-[43%] flex flex-col gap-7 text-(--text-primary)">
                    <h1 className="font-semibold text-4xl xl:text-[54px] lg:text-5xl w-full leading-tight">
                        Manage your <br />
                        developer journey <br />
                        <span className="text-(--primary)"> in one place.</span>
                    </h1>
                    <p className="text-xl w-full text-(--text-secondary) leading-relaxed">
                        Devora helps you unify your GitHub activity,
                        projects, skills and tasks so you can focus
                        on building amazing things.
                    </p>
                    <div className="flex max-sm:flex-col gap-5 max-sm:w-full">
                        <button className="flex gap-2 items-center justify-center font-semibold w-full sm:w-50 h-12 bg-(--button-primary) hover:bg-(--button-primary-hover) rounded-md text-white">
                            Get Started for Free
                            <IoMdArrowForward className="w-5 h-5" />
                        </button>
                        <button className="w-full sm:w-35 h-12 font-semibold border-(--button-primary) border rounded-md hover:bg-(--button-secondary-hover) ">
                            Learn More
                        </button>
                    </div>
                </div>
                <div className="hidden md:flex md:w-[55%] ">
                    <img src="/images/hero.png" alt="" className="rounded-2xl" />
                </div>
            </div>
            <div className="w-[95%] flex flex-wrap gap-5 md:gap-12 max-xl:mt-8 max-md:justify-center">
                <div className="flex gap-3 items-center text-(--text-primary)">
                    <IoLogoGithub className=" w-6 h-6" />
                    <p>GitHub integration</p>
                </div>
                <div className="flex gap-3 items-center">
                    <GoShieldCheck className="text-green-700 w-6 h-6" />
                    <p className="text-(--text-primary)">Secure & Privet</p>
                </div>
                <div className="flex gap-2 items-center text-(--text-primary)">
                    <FaCode className="w-6 h-6" />
                    <p className="">Developer Focused</p>
                </div>
            </div>
        </div>
    )
}

export default Hero;