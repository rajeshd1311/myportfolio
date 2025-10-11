import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import type { PersonalProject } from "@shared/schema";

export default function PersonalProjects() {
  const { data: projects = [], isLoading } = useQuery<PersonalProject[]>({
    queryKey: ["/api/personal-projects"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "LIVE":
        return "bg-accent/20 text-accent";
      case "BETA":
        return "bg-yellow-500/20 text-yellow-600 dark:text-yellow-500";
      case "ACTIVE":
        return "bg-green-500/20 text-green-600 dark:text-green-500";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (isLoading) {
    return (
      <section id="projects" className="py-20 bg-muted/50 dark:bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/30 dark:from-muted/30 dark:via-background dark:to-muted/30 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold mb-4 font-display dark:text-foreground">Personal Projects</h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Side projects and experiments exploring the latest in AI/ML product development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className={`card-hover fade-in stagger-${(index % 3) + 1} bg-card/80 dark:bg-card/80 backdrop-blur-sm border-border/50 dark:border-border/50 hover:border-primary/30 dark:hover:border-primary/30 relative overflow-hidden group`}
              data-testid={`project-${project.id}`}
            >
              <CardContent className="p-6 relative z-10">
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="mb-4 relative overflow-hidden rounded-xl">
                  <img 
                    src={project.imageUrl} 
                    alt={`${project.title} interface`}
                    className="rounded-xl w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`project-image-${project.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold text-card-foreground dark:text-card-foreground">{project.title}</h3>
                  <Badge 
                    className={getStatusColor(project.status)}
                    data-testid={`project-status-${project.id}`}
                  >
                    {project.status}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground dark:text-muted-foreground mb-4">
                  {project.description}
                </p>
                
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="outline"
                        className="bg-muted text-muted-foreground border-border dark:bg-muted dark:text-muted-foreground dark:border-border"
                        data-testid={`project-tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
                
                <div className="flex gap-3">
                  {project.liveUrl && (
                    <Button 
                      asChild
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                      data-testid={`project-live-link-${project.id}`}
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button 
                      variant="outline" 
                      size="icon"
                      asChild
                      className="border-border hover:bg-muted dark:border-border dark:hover:bg-muted"
                      data-testid={`project-github-link-${project.id}`}
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
