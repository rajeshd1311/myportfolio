import { Button } from "@/components/ui/button";
import profileImage from "@assets/profile pic_1757265549298.jpeg";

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
    <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden geometric-pattern">
      {/* Neural Network Background */}
      <div className="absolute inset-0 neural-network">
        {/* Neural nodes */}
        <div className="neural-node" style={{ top: '20%', left: '10%', animationDelay: '0s' }}></div>
        <div className="neural-node" style={{ top: '60%', left: '15%', animationDelay: '1s' }}></div>
        <div className="neural-node" style={{ top: '40%', left: '85%', animationDelay: '2s' }}></div>
        <div className="neural-node" style={{ top: '70%', left: '90%', animationDelay: '1.5s' }}></div>
        
        {/* Neural connections */}
        <div className="neural-connection" style={{ top: '20%', left: '10%', width: '200px', transform: 'rotate(25deg)', animationDelay: '0.5s' }}></div>
        <div className="neural-connection" style={{ top: '60%', left: '15%', width: '150px', transform: 'rotate(-15deg)', animationDelay: '2s' }}></div>
        <div className="neural-connection" style={{ top: '40%', right: '15%', width: '180px', transform: 'rotate(45deg)', animationDelay: '1s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in stagger-1">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 font-display leading-tight">
              Launching and scaling AI platforms that 
              <span className="text-primary dark:text-primary block">solve user pain points</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground dark:text-muted-foreground mb-8 leading-relaxed">
              Senior Product Manager with 13+ years of experience, specializing in developing and scaling AI-powered platforms. Currently at Cigna Group, responsible for building the personalization stack and transitioning legacy data into CDP that handles 10mn+ customer data, launches 500k+ campaigns/month, incurring $220mn+ costs/year. Prior experience at Crayon Data, where I led cross-functional teams to build AI-driven marketplaces, serving personalized recommendations to 22mn+ customers and generated $400mn+ incremental spends.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("#case-studies")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 text-base px-8 py-3"
                data-testid="view-case-studies-button"
              >
                View Case Studies
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="border-border hover:bg-muted dark:border-border dark:hover:bg-muted text-base px-8 py-3"
                data-testid="get-in-touch-button"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          
          <div className="scale-in stagger-2">
            <div className="relative floating">
              <div className="absolute inset-0 ai-gradient-bg rounded-2xl opacity-20 blur-xl scale-110"></div>
              <img 
                src={profileImage} 
                alt="Rajesh Dutta - Senior Product Manager" 
                className="relative rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover aspect-square ring-2 ring-primary/20"
                data-testid="hero-image"
              />
              <div className="absolute -bottom-6 -right-6 glass-effect p-4 rounded-xl border backdrop-blur-2xl">
                <div className="text-sm font-semibold text-primary dark:text-primary font-display" data-testid="experience-years">13+ Years</div>
                <div className="text-xs text-muted-foreground dark:text-muted-foreground" data-testid="experience-domain">AI/ML Products</div>
              </div>
              <div className="absolute -top-3 -left-3 w-6 h-6 bg-accent rounded-full animate-pulse opacity-80"></div>
              <div className="absolute top-4 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse opacity-60" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
