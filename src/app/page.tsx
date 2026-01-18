import HeroSection from '@/components/home/HeroSection';
import TrustSignals from '@/components/home/TrustSignals';
import ProblemSolution from '@/components/home/ProblemSolution';
import CoreCapabilities from '@/components/home/CoreCapabilities';
import ProcessFlow from '@/components/home/ProcessFlow';
import IndustriesServed from '@/components/home/IndustriesServed';
import WhyQwibik from '@/components/home/WhyQwibik';
import CaseStudyHighlight from '@/components/home/CaseStudyHighlight';
import Testimonials from '@/components/home/Testimonials';
import TechStack from '@/components/home/TechStack';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <TrustSignals />
      <ProblemSolution />
      <CoreCapabilities />
      <ProcessFlow />
      <IndustriesServed />
      <WhyQwibik />
      <CaseStudyHighlight />
      <Testimonials />
      <TechStack />
      <FinalCTA />
    </div>
  );
}
