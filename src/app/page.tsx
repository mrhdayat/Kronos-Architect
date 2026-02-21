import HeroSection from '@/components/HeroSection';
import VisionSection from '@/components/VisionSection';
import ExpertiseSection from '@/components/ExpertiseSection';
import ProjectGrid from '@/components/ProjectGrid';
import AwardsSection from '@/components/AwardsSection';
import GiantFooter from '@/components/GiantFooter';

export default function Home() {
  return (
    <main className="w-full relative flex flex-col">
      <div className="w-full min-w-0">
        <HeroSection />
        <VisionSection />
        <ExpertiseSection />
        <ProjectGrid />
        <AwardsSection />
        <GiantFooter />
      </div>
    </main>
  );
}
