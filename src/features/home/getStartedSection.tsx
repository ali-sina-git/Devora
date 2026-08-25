import { IoMdArrowForward } from "react-icons/io";
import { MdRocketLaunch } from "react-icons/md";

const GetStartedSection = () => {
    return (
        <div className="w-full flex justify-center">
            <div className="w-[95%] max-lg:gap-10 lg:h-60 py-10 px-10 lg:px-30 shadow-md bg-linear-to-r from-(--primary-soft)/54 to-(--primary-muted)/85
                rounded-2xl border border-white/5 flex flex-col lg:flex-row items-center justify-between "
            >
                <div className="flex gap-10">
                    <div className="w-25 h-25 rounded-[50%] shadow-md bg-(--primary)/15 hidden sm:flex justify-center items-center">
                        <MdRocketLaunch className="w-15 h-15 text-(--text-primary)" />
                    </div>
                    <div className="w-full sm:w-95 text-(--text-primary) flex flex-col gap-5">
                        <p className="text-2xl sm:text-4xl font-semibold">
                            Ready to simplify your developer workflow?
                        </p>
                        <p className="sm:text-lg text-(--text-secondary)">
                            Join thousands of developers who are already building better with DevSpace.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col gap-3 items-center">
                    <button className="font-semibold flex gap-2 items-center justify-center w-60 h-12 bg-(--button-primary) hover:bg-(--button-primary-hover) rounded-md text-white">
                        Get Started for Free
                        <IoMdArrowForward className="w-5 h-5" />
                    </button>
                    <p className="text-(--text-secondary)">No credit card required</p>
                </div>
            </div>
        </div>
    )
}

export default GetStartedSection;