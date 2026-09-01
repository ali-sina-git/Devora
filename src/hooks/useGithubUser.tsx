import { useQuery } from "@tanstack/react-query"
import getGithubUser from "../services/getGithubUser"

const useGithubUser = (username: string) => {
    return useQuery({
        queryKey: ['github-user', username],

        queryFn: () => getGithubUser(username),
    });
};

export default useGithubUser;