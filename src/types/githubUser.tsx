export interface GithubUser {
    public_repos: number,
    name: string | null,
    login: string,
    avatar_url: string,
    bio: string | null,
    followers: number,
    following: number,
    created_at: string,
    updated_at: string,
    location: string
}