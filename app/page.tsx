import LandingNavbar from '@/components/landing/LandingNavbar';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import HowItWorks from '@/components/landing/HowItWorks';
import TemplatesShowcase from '@/components/landing/TemplatesShowcase';
import Industries from '@/components/landing/Industries';
import Testimonials from '@/components/landing/Testimonials';
import CTASection from '@/components/landing/CTASection';
import Footer from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a1a] text-white overflow-x-hidden">
      <LandingNavbar />
      <Hero />
      <Features />
      <HowItWorks />
      <TemplatesShowcase />
      <Industries />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
