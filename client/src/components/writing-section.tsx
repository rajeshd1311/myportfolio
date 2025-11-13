import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Clock, Calendar, FileText } from "lucide-react";
import { SiLinkedin } from "react-icons/si";

export default function WritingSection() {
  const articles = [
    {
      id: "1",
      title: "From Random to Reliable: The Final Step to Actually Trusting AI",
      excerpt: "How to build trust in AI outputs by solving for the problem of non-determinism",
      category: "AI/ML",
      readTime: "5 min",
      publishDate: "14th Sep, 2025",
      platform: "Medium",
      url: "https://medium.com/@rajeshdutta/from-random-to-reliable-the-final-step-to-actually-trusting-ai-00f867a6f4be",
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
    {
      id: "2",
      title: "Platforms vs Products: Understanding the Key Differences and the Journey to Scale",
      excerpt: "This article explains the core differences between products (which solve direct user problems as standalone solutions) and platforms (which act as ecosystems enabling interactions among multiple participant groups), highlighting how companies evolve from products to platforms to achieve greater scale and network effects.",
      category: "Product Strategy",
      readTime: "7 min",
      publishDate: "29th Oct, 2025",
      platform: "Medium",
      url: "https://medium.com/@rajeshdutta/platforms-vs-products-understanding-the-key-differences-and-the-journey-to-scale-1099459093a6",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
    {
      id: "3",
      title: "Different Types of Digital Platforms",
      excerpt: "A mental model to classify platforms by the type of core user problem they solve - handy for understanding how to scale platforms",
      category: "Product Strategy",
      readTime: "6 min",
      publishDate: "5th Nov, 2024",
      platform: "Medium",
      url: "https://medium.com/@rajeshdutta/different-types-of-digital-platforms-9b3a54c990f3",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AI/ML":
        return "bg-indigo-500/20 text-indigo-600 dark:text-indigo-500";
      case "Product Strategy":
        return "bg-blue-500/20 text-blue-600 dark:text-blue-500";
      case "Healthcare AI":
        return "bg-green-500/20 text-green-600 dark:text-green-500";
      case "Career Insights":
        return "bg-purple-500/20 text-purple-600 dark:text-purple-500";
      case "Data Strategy":
        return "bg-orange-500/20 text-orange-600 dark:text-orange-500";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getPlatformBadge = (platform: string) => {
    if (platform === "Medium") {
      return {
        icon: FileText,
        color: "bg-gray-800/20 text-gray-800 dark:text-gray-300 border-gray-800/30 dark:border-gray-300/30",
        label: "Medium"
      };
    } else if (platform === "LinkedIn") {
      return {
        icon: SiLinkedin,
        color: "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-blue-600/30 dark:border-blue-400/30",
        label: "LinkedIn"
      };
    }
    return {
      icon: ExternalLink,
      color: "bg-muted text-muted-foreground",
      label: platform
    };
  };

  return (
    <section id="writing" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold mb-4 font-display dark:text-foreground">Writing & Insights</h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Sharing thoughts on AI product management, personalization strategies, and industry trends
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {articles.map((article, index) => {
            const platformBadge = getPlatformBadge(article.platform);
            const PlatformIcon = platformBadge.icon;
            
            return (
              <Card 
                key={article.id} 
                className={`card-hover fade-in stagger-${(index % 4) + 1} bg-card/80 dark:bg-card/80 backdrop-blur-sm border-border/50 dark:border-border/50 hover:border-primary/30 dark:hover:border-primary/30 relative overflow-hidden group`}
                data-testid={`article-${article.id}`}
              >
                <CardContent className="p-6">
                  <div className="mb-4">
                    <img 
                      src={article.imageUrl} 
                      alt={`${article.title} cover`}
                      className="rounded-xl w-full h-48 object-cover"
                      data-testid={`article-image-${article.id}`}
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <Badge 
                      className={getCategoryColor(article.category)}
                      data-testid={`article-category-${article.id}`}
                    >
                      {article.category}
                    </Badge>
                    <Badge 
                      variant="outline"
                      className={platformBadge.color}
                      data-testid={`article-platform-${article.id}`}
                    >
                      <PlatformIcon className="w-3 h-3 mr-1" />
                      {platformBadge.label}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-card-foreground dark:text-card-foreground mb-3">
                    {article.title}
                  </h3>
                  
                  <p className="text-muted-foreground dark:text-muted-foreground mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground dark:text-muted-foreground mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{article.publishDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => window.open(article.url, '_blank', 'noopener,noreferrer')}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                    data-testid={`article-button-${article.id}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Read on {article.platform}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center mt-12 fade-in">
          <p className="text-muted-foreground dark:text-muted-foreground mb-4">
            More articles coming soon! Follow me on Medium to get notified when I publish new content.
          </p>
          <Button
            asChild
            variant="outline"
            className="border-border hover:bg-muted dark:border-border dark:hover:bg-muted"
            data-testid="follow-medium-button"
          >
            <a href="https://medium.com/@rajeshdutta" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Follow on Medium
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}