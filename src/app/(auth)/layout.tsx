import { FaCode } from "react-icons/fa6";
import { FaRegFolderClosed } from "react-icons/fa6";
import { PiChartLineUpBold } from "react-icons/pi";
import { RxPeople } from "react-icons/rx";

const AuthLayout = ({ children, }: { children: React.ReactNode }) => {
    return (
        <div className="w-full flex justify-center items-center p-3 xs:p-7 ">
            <div className="w-full h-150 bg-(--primary-soft)/45 rounded-2xl flex border border-(--border) shadow-md">
                <div className="w-[50%] p-10 relative hidden lg:flex flex-col">
                    <div className="h-10 flex items-center">

                    </div>
                    <div className="flex flex-col gap-5 text-(--text-secondary)">
                        <p className="font-semibold text-5xl w-full leading-tight text-(--text-primary)">
                            Organize. Build. <br />
                            Ship. <span className="text-(--primary)">Repeat.</span>
                        </p>
                        <p className="w-95 text-lg leading-relaxed">
                            Devora helps developers connect their GitHub, manage projects, track progress, and ship better software together.
                        </p>
                        <p className="flex items-center gap-3">
                            <FaCode className="w-5 h-5 text-(--primary)" />
                            Connect your GitHub
                        </p>
                        <p className="flex items-center gap-3">
                            <FaRegFolderClosed className="w-5 h-5 text-(--primary)" />
                            Manage your projects
                        </p>
                        <p className="flex items-center gap-3">
                            <PiChartLineUpBold className="w-5 h-5 text-(--primary)" />
                            Track your progress
                        </p>
                        <p className="flex items-center gap-3">
                            <RxPeople className="w-5 h-5 text-(--primary)" />
                            Built for developers
                        </p>
                    </div>
                    <div className="absolute -z-1 bottom-10 right-10 hidden lg:flex">
                        <img src="/images/login-pic.png" alt="" className="w-100" />
                    </div>
                </div>
                <div className="w-full lg:w-[50%] h-full max-lg:border max-lg:rounded-2xl lg:border-l :border-(--border) p-10 flex justify-center
                    xs:bg-linear-to-r xs:from-(--surface)/80 xs:to-(--surface-elevated)/30 lg:rounded-e-2xl"
                >
                    {children}
                </div>
            </div>
        </div >
    )
}

export default AuthLayout;