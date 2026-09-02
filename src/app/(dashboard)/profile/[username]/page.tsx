type Props = {
    params: Promise<{
        username: string;
    }>;
};

import UserInfo from "@/src/features/profile/userInfo";
import RepoList from "@/src/features/profile/repoList";

const Profile = async (params: Props) => {
    const username = params;

    return (
        <div className="w-full flex flex-col gap-5">
            <UserInfo/>
            <RepoList />
        </div>
    )
}

export default Profile;