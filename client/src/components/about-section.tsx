import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, TrendingUp, Rocket, Settings, Handshake, Download } from "lucide-react";
import resumePdf from "@assets/Resume-Rajesh Dutta_1757300060215.pdf";

export default function AboutSection() {
  const coreExpertise = [
    { icon: Brain, label: "AI/ML Product Strategy" },
    { icon: Users, label: "Cross-functional Leadership" },
    { icon: TrendingUp, label: "Data-Driven Decision Making" },
    { icon: Rocket, label: "Product Launch & Growth" },
    { icon: Settings, label: "Technical Product Management" },
    { icon: Handshake, label: "Stakeholder Management" },
  ];

  const experience = [
    {
      title: "Senior Product Manager",
      company: "The Cigna Group",
      period: "2022 - Present",
      description: "Driving CDP enhancements, personalization initiatives, and AI-native product strategy for healthcare solutions",
      isActive: true,
    },
    {
      title: "Product Manager",
      company: "Crayon Data",
      period: "2020 - 2022",
      description: "Led $400M+ impact AI marketplace, building 0-1 products and AI-driven personalization platforms",
      isActive: false,
    },
    {
      title: "Product Manager",
      company: "Fintech Solutions",
      period: "2016 - 2020",
      description: "Built innovative fintech products focusing on user experience and scalable platform architecture",
      isActive: false,
    },
    {
      title: "Associate Product Manager",
      company: "FMCG Company",
      period: "2012 - 2016",
      description: "Started career in FMCG, developing consumer products and learning foundational product management skills",
      isActive: false,
    },
  ];

  const handleDownloadResume = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Rajesh-Dutta-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="fade-in stagger-1">
            <h2 className="text-4xl font-bold mb-6 font-display dark:text-foreground">About Me</h2>
            <div className="space-y-4 text-muted-foreground dark:text-muted-foreground leading-relaxed">
              <p>
                I'm a Senior Product Manager with 12+ years of experience across FMCG, Fintech, and Healthcare, specializing in building 0–1 products and AI-driven personalization platforms. Throughout my career, I've led cross-functional teams to ship innovative solutions that drive significant business impact.
              </p>
              <p>
                Currently at Cigna Group, I drive CDP enhancements, personalization initiatives, and AI-native product strategy. My approach combines deep technical understanding with user-centric design principles to create products that solve real-world problems.
              </p>
              <p>
                My past successes include leading a $400M+ impact AI marketplace at Crayon Data, where I focused on building scalable platforms that leverage AI to deliver personalized experiences across different industries.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 font-display dark:text-foreground">Core Expertise</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {coreExpertise.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-2">
                      <IconComponent className="w-5 h-5 text-accent dark:text-accent" />
                      <span className="text-foreground dark:text-foreground">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <Button
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                data-testid="download-resume-button"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </div>
          </div>

          <div className="fade-in stagger-2">
            <Card className="bg-card/80 dark:bg-card/80 backdrop-blur-sm border-border/50 dark:border-border/50 hover:border-primary/30 dark:hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 font-display text-card-foreground dark:text-card-foreground">Experience</h3>
                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <div 
                      key={index} 
                      className={`border-l-2 ${exp.isActive ? 'border-accent' : 'border-muted'} pl-6`}
                      data-testid={`experience-${index}`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-card-foreground dark:text-card-foreground">{exp.title}</h4>
                        <span className="text-sm text-muted-foreground dark:text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-muted-foreground dark:text-muted-foreground mb-2">{exp.company}</p>
                      <p className="text-sm text-muted-foreground dark:text-muted-foreground">{exp.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4 font-display text-card-foreground dark:text-card-foreground">Education</h3>
                  <div className="border-l-2 border-accent pl-6" data-testid="education">
                    <h4 className="font-semibold text-card-foreground dark:text-card-foreground">MBA, Technology Management</h4>
                    <p className="text-muted-foreground dark:text-muted-foreground">Stanford Graduate School of Business</p>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">2016 - 2018</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
