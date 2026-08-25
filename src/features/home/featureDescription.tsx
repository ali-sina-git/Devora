import FeatureCard from "@/src/components/ui/featureCard";

type Feature = {
    id: number;
    title: string;
    description: string;
    img: string;
};

const FeatureDescription = () => {
    const features: Feature[] = [
        { id: 1, title: 'GitHub Integration', img: 'github_icon_high_res', description: 'Sync your repositories, commits, pull requests, and contributors seamlessly' },
        { id: 2, title: 'Project Management', img: 'project_management_icon_high_res', description: 'Organize your projects, track progress, and manage tasks efficiently.' },
        { id: 3, title: 'Skills & Profile', img: 'skills_profile_icon_high_res', description: 'Showcase your skills, experience, and achievements in one beautiful profile.' },
        { id: 4, title: 'Tasks & Productivity', img: 'tasks_productivity_icon_high_res', description: 'Plan your tasks, set pnorities, and boost your productivity every day.' }
    ]

    return (
        <div className="w-full flex flex-col justify-center items-center gap-10 ">
            <div className="flex flex-col items-center gap-5 text-center">
                <h2 className="text-4xl text-(--text-primary) font-semibold">Everything you need to ship more</h2>
                <p className="text-lg text-(--text-secondary)">Powerful features to help you track, organize and grow as a developer</p>
            </div>
            <div className="w-[95%] flex justify-between flex-col lg:flex-row max-lg:gap-5 items-center ">
                {features.map((featureItem) => {
                    return (
                        <FeatureCard key={featureItem.id} title={featureItem.title} img={featureItem.img} description={featureItem.description} />
                    )
                })}
            </div>
        </div>
    )
}

export default FeatureDescription;