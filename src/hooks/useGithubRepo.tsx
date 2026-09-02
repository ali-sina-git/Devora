import { useQuery } from "@tanstack/react-query";
import getGithubRepo from "../services/getGithubRepo";

const useGithubRepo = (username: string) => {
    return useQuery({
        queryKey: ['github-repo', username],

        queryFn: () => getGithubRepo(username)
    })
}

export default useGithubRepo