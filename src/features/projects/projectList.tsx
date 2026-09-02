'use client'

import useGithubRepo from "@/src/hooks/useGithubRepo";
import { MdOutlineComputer } from "react-icons/md";
import { useState } from "react";
import { Button } from "@/src/components/ui/button";

const ProjectList = () => {
    const username = localStorage.getItem('username');
    const [search, setSearch] = useState('');
    const [language, setLanguage] = useState('all');
    const [sort, setSort] = useState('');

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

    if (!projects) {
        return <div className="text-white">---</div>
    }

    const filterRepos = projects.filter((repo) => {
        const matchesSearch = repo.name.toLowerCase().includes(search.toLowerCase());

        const matchesLanguage = language === "all" || repo.language === language;

        return matchesSearch && matchesLanguage;
    });

    // filterRepos.sort((a, b) => {
    //     if (sort === "stars") {
    //         return b.stargazers_count - a.stargazers_count;
    //     }

    //     if (sort === "forks") {
    //         return b.forks_count - a.forks_count;
    //     }

    //     if (sort === "name") {
    //         return a.name.localeCompare(b.name);
    //     }

    //     return null;
    // })

    return (
        <div className="flex flex-col gap-5">
            <div className="w-full h-15 p-5 bg-(--primary-muted)/50 rounded-2xl flex items-center justify-between text-(--text-primary)">
                <input type="text" name="" id="" placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value) }} className="w-100 h-10 pl-2 bg-(--surface-secondary) rounded-lg border-(--border) border" />
                <div className="flex gap-5">
                    <select
                        value={language}
                        onChange={e => setLanguage(e.target.value)}
                        className="w-45 h-10 pl-5 rounded-lg bg-(--surface) text-(--text-primary)"
                    >
                        <option value="all">All Languages</option>
                        <option value="TypeScript">TypeScript</option>
                        <option value="JavaScript">JavaScript</option>
                        <option value="Python">Python</option>
                    </select>
                    <select
                        value={sort}
                        onChange={e => setSort(e.target.value)}
                        className="w-45 h-10 pl-5 rounded-lg bg-(--surface) text-(--text-primary)"
                    >
                        <option value="Stars">Stars</option>
                        <option value="Date">Date</option>
                        <option value="Name">Name</option>
                    </select>
                </div>
            </div>
            {filterRepos.map((repoItem) => {
                return (
                    <div key={repoItem.id} className="w-full h-25 p-5 bg-(--background-secondary) rounded-2xl flex items-center justify-between text-(--text-primary)">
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

export default ProjectList;