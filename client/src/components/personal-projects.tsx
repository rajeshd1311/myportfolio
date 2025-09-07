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
    <section id="projects" className="py-20 bg-muted/50 dark:bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold mb-4 dark:text-foreground">Personal Projects</h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Side projects and experiments exploring the latest in AI/ML product development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className={`card-hover fade-in stagger-${(index % 3) + 1} bg-card dark:bg-card border-border dark:border-border`}
              data-testid={`project-${project.id}`}
            >
              <CardContent className="p-6">
                <div className="mb-4">
                  <img 
                    src={project.imageUrl} 
                    alt={`${project.title} interface`}
                    className="rounded-xl w-full h-40 object-cover"
                    data-testid={`project-image-${project.id}`}
                  />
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
