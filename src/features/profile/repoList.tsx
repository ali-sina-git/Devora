'use client'

import useGithubRepo from "@/src/hooks/useGithubRepo";
import { MdOutlineComputer } from "react-icons/md";

const RepoList = () => {
    const username = localStorage.getItem('username')

    if (!username) {
        return (
            <div>
                errorrrrrrrrrrrrr
            </div>
        )
    }

    const { data, isLoading, isError } = useGithubRepo(username);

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
        <div className="flex flex-col gap-5">
            <h1 className="text-2xl text-(--primary)">Repository List</h1>
            {data.map((repoItem) => {
                return (
                    <div key={repoItem.id} className="w-150 h-25 p-5 bg-(--background-secondary) rounded-2xl flex items-center justify-between text-(--text-primary)">
                        <div className="flex gap-2">
                            <MdOutlineComputer className="w-5 h-5" />
                            <div className="w-100">
                                <p className="truncate">{repoItem.name}</p>
                                <p className="truncate text-(--text-secondary)">{repoItem.description == null ? 'description...' : repoItem.description}</p>
                            </div>
                        </div>
                        <p className="truncate w-20 text-(--text-secondary)">{repoItem.language == null ? 'language...' : repoItem.language}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default RepoList;