'use client'

// import SearchBar from "@/src/features/projects/searchBar";
import ProjectList from "@/src/features/projects/projectList";
import useGithubRepo from "@/src/hooks/useGithubRepo";
import { useState } from "react";

const Projects = () => {
    const username = localStorage.getItem('username')

    if (!username) {
        return (
            <div>
                errorrrrrrrrrrrrr
            </div>
        )
    }

    const { data, isLoading, isError } = useGithubRepo(username);
    const [projects, setProjects] = useState(data);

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
        <div>
            {/* <SearchBar setProjects={setProjects} /> */}
            <ProjectList />
        </div>
    )
}

export default Projects;