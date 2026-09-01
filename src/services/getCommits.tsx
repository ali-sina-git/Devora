import { Commits } from "../types/commits";
import axios from "axios";

const getCommits = async (username : string) : Promise<Commits> => {
    const res = await axios.get(`https://api.github.com/search/commits?q=author:${username}&sort=author-date&order=desc&per_page=6`);

    return res.data;
}

export default getCommits;