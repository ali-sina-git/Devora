import Hero from "../features/home/hero";
import TrustedBy from "../features/home/trustedBy";
import FeatureDescription from "../features/home/featureDescription";
import GetStartedSection from "../features/home/getStartedSection";

export default function Home() {
  return (
    <main className="mt-23 flex flex-col gap-10">
      <Hero />
      <TrustedBy />
      <FeatureDescription />
      <GetStartedSection />
    </main>
  );
}
