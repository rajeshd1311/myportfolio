import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ImpactMetrics from "@/components/impact-metrics";
import CaseStudies from "@/components/case-studies";
import PersonalProjects from "@/components/personal-projects";
import WritingSection from "@/components/writing-section";
import AboutSection from "@/components/about-section";
import Testimonials from "@/components/testimonials";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import CaseStudyModal from "@/components/case-study-modal";
import Chatbot from "@/components/chatbot";
import { useState, useEffect } from "react";

export default function Home() {
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(null);

  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground dark:bg-background dark:text-foreground">
      <Navigation />
      
      <main>
        <HeroSection />
        <ImpactMetrics />
        <CaseStudies onOpenCaseStudy={setSelectedCaseStudyId} />
        <PersonalProjects />
        <WritingSection />
        <AboutSection />
        <Testimonials />
        <ContactSection />
      </main>
      
      <Footer />
      
      <CaseStudyModal 
        caseStudyId={selectedCaseStudyId}
        onClose={() => setSelectedCaseStudyId(null)}
      />
      
      <Chatbot />
    </div>
  );
}
