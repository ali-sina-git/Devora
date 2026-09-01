import { useQuery } from "@tanstack/react-query";
import getCommits from "../services/getCommits";

const useCommits = (username : string) => {
    return useQuery({
        queryKey: ['recent-activity', username],

        queryFn: () => getCommits(username),
    });
};

export default useCommits;