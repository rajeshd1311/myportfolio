import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Heart, ShoppingCart, Bot } from "lucide-react";
import type { CaseStudy } from "@shared/schema";
import { caseStudyImages } from "@/lib/case-study-images";

interface CaseStudiesProps {
  onOpenCaseStudy: (id: string) => void;
}

export default function CaseStudies({ onOpenCaseStudy }: CaseStudiesProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: caseStudies = [], isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"],
  });

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "fintech", label: "FinTech" },
    { id: "healthcare", label: "HealthTech" },
    { id: "ecommerce", label: "E-Commerce" },
  ];

  const filteredCaseStudies = activeFilter === "all" 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "fintech":
        return <Shield className="w-6 h-6 text-white" />;
      case "healthcare":
        return <Heart className="w-6 h-6 text-white" />;
      case "ecommerce":
        return <ShoppingCart className="w-6 h-6 text-white" />;
      default:
        return <Bot className="w-6 h-6 text-white" />;
    }
  };

  const getCategoryGradient = (category: string) => {
    switch (category) {
      case "fintech":
        return "from-blue-600 to-indigo-600";
      case "healthcare":
        return "from-emerald-500 to-teal-600";
      case "ecommerce":
        return "from-orange-500 to-amber-600";
      default:
        return "from-purple-600 to-violet-600";
    }
  };

  if (isLoading) {
    return (
      <section id="case-studies" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="case-studies" className="py-20 relative overflow-hidden">
      {/* Executive background pattern */}
      <div className="absolute inset-0 geometric-pattern opacity-20"></div>
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-gradient-to-r from-accent/5 to-primary/5 rounded-full blur-2xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display dark:text-foreground">Case Studies</h2>
          <p className="text-lg sm:text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Deep dives into complex AI product challenges and solutions across different industries
          </p>
        </div>

        {/* Executive Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in stagger-1">
          {categories.map((category, index) => (
            <Button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              variant={activeFilter === category.id ? "default" : "secondary"}
              className={`dashboard-card transition-all duration-500 hover:scale-105 ${
                activeFilter === category.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 border-primary/50" 
                  : "hover:bg-primary/10 hover:border-primary/30"
              }`}
              style={{animationDelay: `${index * 100}ms`}}
              data-testid={`filter-${category.id}`}
            >
              <span className="relative z-10">{category.label}</span>
              {activeFilter === category.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg animate-pulse"></div>
              )}
            </Button>
          ))}
        </div>

        {/* Executive Case Study Cards */}
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredCaseStudies.map((study, index) => (
            <Card 
              key={study.id} 
              className={`glass-advanced hover:shadow-2xl hover:shadow-primary/10 transition-all duration-700 hover:scale-[1.02] hover:-translate-y-2 fade-in stagger-${(index % 4) + 2} relative overflow-hidden group cursor-pointer`}
              style={{animationDelay: `${index * 150}ms`}}
              data-testid={`case-study-${study.id}`}
            >
              {/* Premium gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryGradient(study.category)} opacity-0 group-hover:opacity-10 transition-opacity duration-700`}></div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              
              <CardContent className="p-4 sm:p-6 lg:p-8 relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getCategoryGradient(study.category)} rounded-lg flex items-center justify-center`}>
                    {getCategoryIcon(study.category)}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-card-foreground dark:text-card-foreground">{study.title}</h3>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">{study.company} • {study.category} • {study.timeframe}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <img 
                    src={caseStudyImages[study.id] || study.imageUrl} 
                    alt={`${study.title} screenshot`}
                    className="rounded-xl w-full h-40 sm:h-48 object-cover"
                    data-testid={`case-study-image-${study.id}`}
                  />
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-accent dark:text-accent mb-2">Challenge</h4>
                    <p className="text-muted-foreground dark:text-muted-foreground">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent dark:text-accent mb-2">Solution</h4>
                    <p className="text-muted-foreground dark:text-muted-foreground">{study.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent dark:text-accent mb-2">Impact</h4>
                    <p className="text-muted-foreground dark:text-muted-foreground">{study.impact}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {study.technologies.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="bg-muted text-muted-foreground dark:bg-muted dark:text-muted-foreground"
                      data-testid={`tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <Button
                  onClick={() => onOpenCaseStudy(study.id)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                  data-testid={`view-case-study-${study.id}`}
                >
                  View Full Case Study
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
