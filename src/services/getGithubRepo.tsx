import axios from "axios";
import { GithubRepo } from "../types/githubRepo";

const getGithubRepo = async (username: string): Promise<GithubRepo[]> => {
    const res = await axios.get(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);

    return res.data;
}

export default getGithubRepo;