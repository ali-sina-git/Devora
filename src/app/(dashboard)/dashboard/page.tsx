import StatsCard from "@/src/features/dashboard/statsCards";
import RecentActivities from "@/src/features/dashboard/recentActivities";

const Dashboard = () => {

    return (
        <div className="flex flex-col gap-5">
            <StatsCard />
            <RecentActivities />
        </div>
    )
}

export default Dashboard;