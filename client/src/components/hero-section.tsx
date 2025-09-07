import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const target = document.querySelector(sectionId);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in stagger-1">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Building AI Products That
              <span className="text-gradient block">Transform Industries</span>
            </h1>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground mb-8 leading-relaxed">
              Senior Product Manager with 12+ years of experience across FMCG, Fintech, and Healthcare, specializing in building 0–1 products and AI-driven personalization platforms. Currently at Cigna Group, I drive CDP enhancements, personalization initiatives, and AI-native product strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("#case-studies")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                data-testid="view-case-studies-button"
              >
                View Case Studies
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="border-border hover:bg-muted dark:border-border dark:hover:bg-muted"
                data-testid="get-in-touch-button"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          
          <div className="fade-in stagger-2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Rajesh Dutta - Senior Product Manager" 
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover aspect-square"
                data-testid="hero-image"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground dark:bg-accent dark:text-accent-foreground p-4 rounded-xl glass-effect">
                <div className="text-sm font-semibold" data-testid="experience-years">13+ Years</div>
                <div className="text-xs opacity-90" data-testid="experience-domain">AI/ML Products</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
