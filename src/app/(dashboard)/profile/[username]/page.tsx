type Props = {
    params: Promise<{
        username: string;
    }>;
};

import UserInfo from "@/src/features/profile/userInfo";

const Profile = async (params: Props) => {
    const username = await params;

    return (
        <div className="w-full">
            <UserInfo/>
        </div>
    )
}

export default Profile;