'use client'

import useGithubUser from "@/src/hooks/useGithubUser";

const Dashboard = () => {
    const { data, isLoading, isError } = useGithubUser('ali-sina-git');

    if(isLoading) {
        return <div className="text-white">ddd</div>
    }

    if(isError) {
        return <div className="text-white">llll</div>
    }

    if(!data) {
        return <div className="text-white">kkkk</div>
    }

    return (
        <div className="">
            {data.login}
        </div>
    )
}

export default Dashboard;