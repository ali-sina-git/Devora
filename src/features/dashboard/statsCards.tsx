'use client'

import useGithubUser from "@/src/hooks/useGithubUser";
import { RiGitRepositoryLine } from "react-icons/ri";
import { BsPeople } from "react-icons/bs";
import { TbUserPlus } from "react-icons/tb";

const StatsCard = () => {
    const username =  localStorage.getItem('username')
    if(!username) {
        return(
            <div>
                errorrrrrrrrrrrrr
            </div>
        )
    }
    const { data, isLoading, isError } = useGithubUser(username);
    const stats = [
        { id: 1, title: 'Repositories', icon: <RiGitRepositoryLine className="w-10 h-10" />, data: data?.public_repos },
        { id: 2, title: 'Followers', icon: <BsPeople className="w-10 h-10" />, data: data?.followers },
        { id: 3, title: 'Following', icon: <TbUserPlus className="w-10 h-10" />, data: data?.following }
    ]

    if (isLoading) {
        return <div className="text-white">Loading...</div>
    }

    if (isError) {
        return <div className="text-white">Error..</div>
    }

    if (!data) {
        return <div className="text-white">---</div>
    }

    return (
        <div className="w-full flex justify-between ">
            {stats.map((statItem) => {
                return (
                    <div key={statItem.id} className="w-80 h-24 p-5 flex gap-3 text-xl bg-(--surface) rounded-2xl text-(--primary)/50">
                        {statItem.icon}
                        <div className="">
                            <p className="text-xl font-semibold text-(--text-primary)">
                                {statItem.title}
                            </p>
                            <p className="text-(--text-secondary)">{statItem.data}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default StatsCard;