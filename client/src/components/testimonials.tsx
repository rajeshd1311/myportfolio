import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      content: "Alex's ability to translate complex AI concepts into actionable product requirements is exceptional. The fraud detection system he led has saved us millions.",
      author: "Sarah Johnson",
      title: "VP of Engineering, TechCorp",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    },
    {
      id: 2,
      content: "Working with Alex on the healthcare recommendation engine was incredible. His user-first approach while leveraging cutting-edge AI is remarkable.",
      author: "Dr. Maria Rodriguez",
      title: "Chief Medical Officer, HealthTech",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    },
    {
      id: 3,
      content: "Alex has an uncanny ability to balance technical feasibility with business impact. The dynamic pricing platform exceeded all our expectations.",
      author: "Michael Chang",
      title: "CEO, E-Commerce Innovations",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/30 dark:from-muted/30 dark:via-background dark:to-muted/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold mb-4 font-display dark:text-foreground">What People Say</h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground">
            Feedback from colleagues, stakeholders, and team members
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id} 
              className={`fade-in stagger-${index + 1} bg-card/80 dark:bg-card/80 backdrop-blur-sm border-border/50 dark:border-border/50 hover:border-primary/30 dark:hover:border-primary/30 card-hover relative overflow-hidden group`}
              data-testid={`testimonial-${testimonial.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4" data-testid={`rating-${testimonial.id}`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-muted-foreground dark:text-muted-foreground mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={`${testimonial.author} testimonial`}
                    className="w-12 h-12 rounded-full object-cover"
                    data-testid={`testimonial-avatar-${testimonial.id}`}
                  />
                  <div>
                    <div className="font-semibold text-card-foreground dark:text-card-foreground">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground dark:text-muted-foreground">
                      {testimonial.title}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
