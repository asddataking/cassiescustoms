import { Hero } from "@/components/home/Hero";
import { UspRow } from "@/components/home/UspRow";
import { Favorites } from "@/components/home/Favorites";
import { HowItWorks } from "@/components/home/HowItWorks";
import { SplitCtas } from "@/components/home/SplitCtas";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramFeed } from "@/components/home/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <UspRow />
      <Favorites />
      <HowItWorks />
      <SplitCtas />
      <Testimonials />
      <InstagramFeed />
    </>
  );
}
