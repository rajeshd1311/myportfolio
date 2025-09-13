import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { X, Shield, Heart, ShoppingCart, Bot } from "lucide-react";
import type { CaseStudy } from "@shared/schema";

interface CaseStudyModalProps {
  caseStudyId: string | null;
  onClose: () => void;
}

export default function CaseStudyModal({ caseStudyId, onClose }: CaseStudyModalProps) {
  const { data: caseStudy, isLoading } = useQuery<CaseStudy>({
    queryKey: ["/api/case-studies", caseStudyId],
    enabled: !!caseStudyId,
  });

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
        return "from-blue-500 to-purple-600";
      case "healthcare":
        return "from-green-500 to-teal-600";
      case "ecommerce":
        return "from-orange-500 to-red-600";
      default:
        return "from-purple-500 to-pink-600";
    }
  };

  if (!caseStudyId) return null;

  return (
    <Dialog open={!!caseStudyId} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card dark:bg-card border-border dark:border-border">
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : caseStudy ? (
          <>
            <DialogHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getCategoryGradient(caseStudy.category)} rounded-lg flex items-center justify-center`}>
                    {getCategoryIcon(caseStudy.category)}
                  </div>
                  <div>
                    <DialogTitle className="text-3xl font-bold text-card-foreground dark:text-card-foreground">
                      {caseStudy.title}
                    </DialogTitle>
                    <p className="text-muted-foreground dark:text-muted-foreground">
                      {caseStudy.company} • {caseStudy.category} • {caseStudy.timeframe}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                  data-testid="close-case-study-modal"
                  aria-label="Close case study modal"
                >
                  <X className="w-6 h-6 text-muted-foreground hover:text-foreground" />
                </button>
              </div>
            </DialogHeader>

            <div className="space-y-8" data-testid={`case-study-modal-${caseStudy.id}`}>
              {/* Main Image */}
              <div className="mb-6">
                <img 
                  src={caseStudy.imageUrl} 
                  alt={`${caseStudy.title} detailed view`}
                  className="rounded-xl w-full h-64 object-cover"
                  data-testid={`modal-case-study-image-${caseStudy.id}`}
                />
              </div>

              {/* Overview Section */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-muted/50 dark:bg-muted/50 p-6 rounded-xl">
                  <h3 className="font-semibold text-accent dark:text-accent mb-3 text-lg">Challenge</h3>
                  <p className="text-muted-foreground dark:text-muted-foreground">{caseStudy.challenge}</p>
                </div>
                <div className="bg-muted/50 dark:bg-muted/50 p-6 rounded-xl">
                  <h3 className="font-semibold text-accent dark:text-accent mb-3 text-lg">Solution</h3>
                  <p className="text-muted-foreground dark:text-muted-foreground">{caseStudy.solution}</p>
                </div>
                <div className="bg-muted/50 dark:bg-muted/50 p-6 rounded-xl">
                  <h3 className="font-semibold text-accent dark:text-accent mb-3 text-lg">Impact</h3>
                  <p className="text-muted-foreground dark:text-muted-foreground">{caseStudy.impact}</p>
                </div>
              </div>

              {/* Technologies Used */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-card-foreground dark:text-card-foreground">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.technologies.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="bg-muted text-muted-foreground dark:bg-muted dark:text-muted-foreground"
                      data-testid={`modal-tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Additional Details */}
              <div className="bg-muted/30 dark:bg-muted/30 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground dark:text-card-foreground">Project Details</h3>
                <p className="text-muted-foreground dark:text-muted-foreground leading-relaxed">
                  This case study represents a comprehensive approach to solving complex business challenges through AI/ML implementation. 
                  The project involved extensive stakeholder collaboration, technical research, iterative development, and careful 
                  performance monitoring to ensure successful deployment and measurable impact.
                </p>
                <p className="text-muted-foreground dark:text-muted-foreground leading-relaxed mt-4">
                  Key learnings from this project have informed subsequent product development strategies and continue to drive 
                  innovation in AI-powered solutions across the organization.
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="p-8 text-center">
            <p className="text-muted-foreground dark:text-muted-foreground">Case study not found.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
