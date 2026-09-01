type Commit = {
    commit: {
        message: string,
        author: {
            date: string,
        },
        sha: string
    },
    repository: {
        name: string
    }
}

export interface Commits {
    items: Commit[]
};