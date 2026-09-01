import axios from "axios"
import { GithubUser } from "../types/githubUser";

const getGithubUser = async (username: string): Promise<GithubUser> => {
    const res = await axios.get(`https://api.github.com/users/${username}`);

    return res.data;
}

export default getGithubUser;