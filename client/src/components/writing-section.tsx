import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Clock, Calendar } from "lucide-react";

export default function WritingSection() {
  const placeholderArticles = [
    {
      id: "1",
      title: "Building 0-1 AI Products: Lessons from the Trenches",
      excerpt: "Key insights from launching AI-powered products from scratch, including strategy, team building, and common pitfalls to avoid in early-stage development.",
      category: "Product Strategy",
      readTime: "8 min read",
      publishDate: "Coming Soon",
      status: "Coming Soon",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
    {
      id: "2", 
      title: "The Future of Personalization in Healthcare",
      excerpt: "How AI-driven personalization is transforming patient experiences and improving health outcomes through data-driven insights and predictive analytics.",
      category: "Healthcare AI",
      readTime: "6 min read", 
      publishDate: "Coming Soon",
      status: "Coming Soon",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
    {
      id: "3",
      title: "From FMCG to Fintech: Cross-Industry Product Lessons", 
      excerpt: "What I learned transitioning between diverse industries and how cross-pollination of ideas drives innovation in product management.",
      category: "Career Insights",
      readTime: "7 min read",
      publishDate: "Coming Soon", 
      status: "Coming Soon",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
    {
      id: "4",
      title: "CDP Strategy: Making Data Work for Personalization",
      excerpt: "Practical approaches to customer data platform implementation and how to leverage CDP for effective AI-driven personalization at scale.",
      category: "Data Strategy", 
      readTime: "9 min read",
      publishDate: "Coming Soon",
      status: "Coming Soon",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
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
          {placeholderArticles.map((article, index) => (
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
                    className="bg-yellow-500/20 text-yellow-600 dark:text-yellow-500 border-yellow-500/30"
                    data-testid={`article-status-${article.id}`}
                  >
                    {article.status}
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
                  disabled
                  className="w-full bg-muted text-muted-foreground cursor-not-allowed"
                  data-testid={`article-button-${article.id}`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Coming Soon on Medium
                </Button>
              </CardContent>
            </Card>
          ))}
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
            <a href="https://medium.com/@rajesh-dutta" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Follow on Medium
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}