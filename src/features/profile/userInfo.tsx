'use client'

import useGithubUser from "@/src/hooks/useGithubUser";

const UserInfo = () => {
    const username = localStorage.getItem('username')

    if (!username) {
        return (
            <div>
                errorrrrrrrrrrrrr
            </div>
        )
    }

    const { data, isLoading, isError } = useGithubUser(username);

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
        <div className="w-full h-54 p-6 flex flex-col justify-between text-lg bg-(--surface) rounded-2xl text-(--text-primary)">
            <div className="flex justify-between">
                <div className="flex gap-30">
                    <div className="flex gap-2">
                        <img src={data.avatar_url} alt="" className="w-15 h-15 rounded-[50%]" />
                        <div className="flex flex-col gap-2 font-semibold">
                            <p>{data.name}</p>
                            <p>{data.login}</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between gap-2 text-[16px] border border-(--border-secondary) rounded-2xl py-2 px-4 w-170">
                    <div className="flex flex-col">
                        <p>{data.public_repos}</p>
                        <span className="text-(--text-secondary)">Repositories</span>
                    </div>
                    <div className="border-l border-(--border-secondary) pl-3">
                        <p>{data.location}</p>
                        <span className="text-(--text-secondary)">Location</span>
                    </div>
                    <div className="border-l border-(--border-secondary) pl-3">
                        <p>{data.followers}</p>
                        <span className="text-(--text-secondary)">Followers</span>
                    </div>
                    <div className="border-l border-(--border-secondary) pl-3">
                        <p>{data.following}</p>
                        <span className="text-(--text-secondary)">Following</span>
                    </div>
                </div>
            </div>
            <div className="w-full h-20 p-3 flex items-center bg-(--primary-soft)/75 rounded-2xl">
                <p>{data.bio == null ? 'about me...' : data.bio}</p>
            </div>
        </div>
    )
}

export default UserInfo;