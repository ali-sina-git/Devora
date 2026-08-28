import axios from "axios"

const getGithubUser = (userName : string) => {
    const res = axios.get('https://api.github.com/users/{username}');

    return res;
}

export default getGithubUser;