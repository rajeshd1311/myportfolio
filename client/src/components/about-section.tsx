import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, TrendingUp, Rocket, Settings, Handshake, Download } from "lucide-react";
import resumePdf from "@assets/Resume-Rajesh Dutta_1763061251131.pdf";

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
      period: "July 2025 - Present",
      description: "Creating data and AI strategy, consolidating legacy systems into CDP hosting 11mn+ customers and serving 500k campaigns/month with $250mn+/year in communication costs",
      isActive: true,
    },
    {
      title: "Lead Product Manager",
      company: "Crayon Data",
      period: "2023 - June 2025",
      description: "Led cross-functional teams to build AI-powered marketplace, onboarded 22mn+ customers, generated $400mn incremental spends and $5mn+ revenues annually. Winner of 2x Leap Award",
      isActive: false,
    },
    {
      title: "Senior Product Manager", 
      company: "Crayon Data",
      period: "2021 - 2023",
      description: "Implemented Gen-AI powered data management system reducing onboarding time by 45%. Delivered self-serve inventory system reducing offer processing by 80%",
      isActive: false,
    },
    {
      title: "Product Manager",
      company: "Crayon Data", 
      period: "Nov 2019 - 2021",
      description: "Built AI-driven personalization platform, drove 35% increase in customer engagement through improved user experience",
      isActive: false,
    },
    {
      title: "Consumer Research & Data Analytics Manager",
      company: "Mintel India",
      period: "Mar 2018 - Nov 2019",
      description: "Head of India research division. Established research methodology and analytics framework, reduced research budget by 8%, nominated for MVP award in first year",
      isActive: false,
    },
    {
      title: "Consumer Insights (FMCG) Manager",
      company: "Nielsen",
      period: "June 2016 - July 2017",
      description: "Account lead for Marico, Johnson & Johnson, Godrej, Adani Group. Won 'Simply Excellent' Award for innovative Saffolalife campaign launch approach",
      isActive: false,
    },
    {
      title: "Account Manager",
      company: "Kantar (IMRB)",
      period: "Mar 2013 - June 2016",
      description: "Account lead for British American Tobacco. Received accelerated promotion within two years. Led consumer segmentation study, presented findings to CMO in Kenya",
      isActive: false,
    },
    {
      title: "Associate Consultant",
      company: "Infosys",
      period: "Apr 2012 - Jan 2013",
      description: "Attended training in Oracle Distribution, obtained CGPA of 5 out of 5",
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
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-accent/40 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-primary/20 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="fade-in stagger-1">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-display dark:text-foreground">About Me</h2>
            <div className="space-y-4 text-muted-foreground dark:text-muted-foreground leading-relaxed">
              <p className="text-sm sm:text-base">
                I'm a Senior Product Manager with 13+ years of experience specializing in AI-powered platforms and personalization. Throughout my career, I've led cross-functional teams to ship innovative solutions that drive significant business impact and serve millions of customers.
              </p>
              <p className="text-sm sm:text-base">
                Currently at The Cigna Group, I'm creating a cohesive data and AI strategy, consolidating legacy systems into a Customer Data Platform hosting 11mn+ customer data and serving 500,000 campaigns per month. Previously at Crayon Data, I built AI-driven marketplaces that generated $400mn+ incremental spends and $5mn+ incremental revenues for banking partners.
              </p>
              <p className="text-sm sm:text-base">
                My key achievements include serving 22mn+ customers through personalized recommendations, reducing data processing times by 45-80% using Gen-AI, increasing customer engagement by 35%, and winning two Leap Awards for outstanding execution and customer delight.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-6 font-display dark:text-foreground">Core Expertise</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {coreExpertise.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div 
                      key={item.label} 
                      className="dashboard-card p-4 rounded-lg group hover:scale-105 transition-all duration-300 cursor-pointer"
                      style={{animationDelay: `${index * 100}ms`}}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                          <IconComponent className="w-5 h-5 text-primary dark:text-primary" />
                        </div>
                        <span className="text-foreground dark:text-foreground font-medium group-hover:text-primary transition-colors duration-300">
                          {item.label}
                        </span>
                      </div>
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
            <Card className="glass-advanced hover:shadow-2xl transition-all duration-500 floating">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-6 font-display text-card-foreground dark:text-card-foreground flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  Experience Timeline
                </h3>
                <div className="space-y-6 relative">
                  {/* Timeline line */}
                  <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-muted"></div>
                  
                  {experience.map((exp, index) => (
                    <div 
                      key={index} 
                      className={`relative pl-8 group hover:bg-primary/5 rounded-lg p-3 transition-all duration-300 ${exp.isActive ? 'bg-primary/10' : ''}`}
                      data-testid={`experience-${index}`}
                      style={{animationDelay: `${index * 200}ms`}}
                    >
                      {/* Timeline dot */}
                      <div className={`absolute left-0 top-4 w-6 h-6 rounded-full border-2 ${exp.isActive ? 'bg-primary border-primary shadow-lg shadow-primary/50' : 'bg-background border-muted'} group-hover:scale-125 transition-all duration-300`}>
                        {exp.isActive && <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>}
                      </div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2">
                        <h4 className="font-semibold text-card-foreground dark:text-card-foreground group-hover:text-primary transition-colors duration-300">{exp.title}</h4>
                        <span className="text-sm text-muted-foreground dark:text-muted-foreground px-2 py-1 bg-muted/50 rounded-full">{exp.period}</span>
                      </div>
                      <p className="text-primary dark:text-primary mb-2 font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground dark:text-muted-foreground leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4 font-display text-card-foreground dark:text-card-foreground">Education</h3>
                  <div className="space-y-4">
                    <div className="border-l-2 border-accent pl-6" data-testid="education-1">
                      <h4 className="font-semibold text-card-foreground dark:text-card-foreground">PGDM (Marketing)</h4>
                      <p className="text-muted-foreground dark:text-muted-foreground">Institute of Management Technology</p>
                      <p className="text-sm text-muted-foreground dark:text-muted-foreground">Ghaziabad, 2012</p>
                    </div>
                    <div className="border-l-2 border-muted pl-6" data-testid="education-2">
                      <h4 className="font-semibold text-card-foreground dark:text-card-foreground">M.Sc. (Computer Science)</h4>
                      <p className="text-muted-foreground dark:text-muted-foreground">St. Xavier's College</p>
                      <p className="text-sm text-muted-foreground dark:text-muted-foreground">Kolkata, 2009</p>
                    </div>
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
