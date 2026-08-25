import Hero from "../features/home/hero";
import TrustedBy from "../features/home/trustedBy";
import FeatureDescription from "../features/home/featureDescription";

export default function Home() {
  return (
    <main className="mt-23 flex flex-col gap-6">
      <Hero />
      <TrustedBy />
      <FeatureDescription />
    </main>
  );
}
