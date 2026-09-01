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
        <div className="w-full h-54 p-6 flex gap-3 text-xl bg-(--surface) rounded-2xl text-(--text-primary)">
            <div className="flex gap-5">
                <img src={data.avatar_url} alt="" className="w-25 h-25 rounded-[50%]" />
                <div className="flex flex-col gap-2">
                    <p>{data.name}</p>
                </div>
            </div>
        </div>
    )
}

export default UserInfo;