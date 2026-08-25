import { title } from "process";

type Feature = {
    title: string;
    description: string;
    img: string;
};

const FeatureCard = (features: Feature) => {
    return (
        <div className="w-full h-60 md:w-150 md:h-45 lg:w-60 lg:h-70 xl:w-75 xl:h-65
            bg-(--surface) rounded-2xl border border-(--white)/5 shadow-(--shadow-card)
            p-8 justify-between items-center flex flex-col text-(--text-primary) text-center">
            <img src={'/icons/features/'+features.img+'.png'} alt={title} className="w-15 h-15 rounded-2xl" />
            <p className="text-2xl font-semibold">{features.title}</p>
            <p className="text-(--text-secondary)">{features.description}</p>
        </div>
    )
}

export default FeatureCard;