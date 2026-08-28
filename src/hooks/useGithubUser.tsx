import { useQuery } from "@tanstack/react-query"
import getGithubUser from "../services/getGithubUser"

const useGithubUser = (userName: string) => {
    useQuery({
        queryKey: ['github-user', userName],

        queryFn: () => {
            getGithubUser(userName)
        }
    });
};

export default useGithubUser;