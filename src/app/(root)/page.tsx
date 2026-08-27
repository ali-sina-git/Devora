import Hero from "@/src/features/home/hero";
import TrustedBy from "@/src/features/home/trustedBy";
import FeatureDescription from "@/src/features/home/featureDescription";
import GetStartedSection from "@/src/features/home/getStartedSection";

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
