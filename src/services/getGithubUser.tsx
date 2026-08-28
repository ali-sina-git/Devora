import axios from "axios"

const GetGithubUser = (userName : string) => {
    const res = axios.get('https://api.github.com/users/{username}');

    return res;
}