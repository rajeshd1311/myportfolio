import { useState, useEffect, useRef } from "react";
import { TrendingUp, Users, DollarSign, Target } from "lucide-react";

// Animated Counter Component
function AnimatedCounter({ 
  end, 
  duration = 2000, 
  prefix = "", 
  suffix = "",
  isVisible,
  onComplete
}: { 
  end: number; 
  duration?: number; 
  prefix?: string; 
  suffix?: string;
  isVisible: boolean;
  onComplete?: () => void;
}) {
  const [count, setCount] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      // Reset when not visible
      setCount(0);
      setHasCompleted(false);
      setHasStarted(false);
      return;
    }

    // Ensure we start fresh
    setCount(0);
    setHasCompleted(false);
    setHasStarted(false);

    // Small delay to ensure initial purple state is visible
    const initialDelay = setTimeout(() => {
      setHasStarted(true);
      
      let startTime: number;
      let animationFrameId: number;
      
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        } else {
          // Ensure final value is exact
          setCount(end);
          setHasCompleted(true);
          onComplete?.();
        }
      };

      animationFrameId = requestAnimationFrame(animate);

      // Cleanup animation frame on unmount
      return () => {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      };
    }, 100);

    return () => {
      clearTimeout(initialDelay);
      setCount(0);
      setHasCompleted(false);
      setHasStarted(false);
    };
  }, [isVisible, end, duration, onComplete]);

  return (
    <div className={`text-6xl font-bold font-display transition-colors duration-300 ${
      hasCompleted ? 'text-green-600 dark:text-green-400' : 'text-primary dark:text-primary'
    }`}>
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
}

export default function ImpactMetrics() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const metrics = [
    { 
      icon: Target, 
      animatedValue: { end: 3, prefix: "", suffix: "" },
      label: "0-1 Products Shipped", 
      testId: "products-metric",
      description: "Built from conception to launch",
      gradient: "from-blue-500 to-cyan-500",
      bgPattern: "rotate-12"
    },
    { 
      icon: Users, 
      animatedValue: { end: 22, prefix: "", suffix: "M+" },
      label: "Customers Served Personalized Recommendations", 
      testId: "users-metric",
      description: "AI-driven personalization at scale",
      gradient: "from-purple-500 to-pink-500",
      bgPattern: "-rotate-12"
    },
    { 
      icon: DollarSign, 
      animatedValue: { end: 5, prefix: "$", suffix: "M" },
      label: "Annual Incremental Revenues Generated", 
      testId: "revenue-metric",
      description: "Generated for banks annually",
      gradient: "from-green-500 to-emerald-500",
      bgPattern: "rotate-6"
    },
    { 
      icon: TrendingUp, 
      animatedValue: { end: 21, prefix: "", suffix: "" },
      label: "Cross-functional Team Members Led", 
      testId: "teams-metric",
      description: "Engineering, data science, design",
      gradient: "from-orange-500 to-red-500",
      bgPattern: "-rotate-6"
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-background via-muted/30 to-background dark:from-background dark:via-muted/30 dark:to-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold mb-4 font-display">Impact at Scale</h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Measurable results from building AI products that transform user experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div 
                key={metric.label}
                className={`group scale-in stagger-${index + 2} relative`}
                data-testid={metric.testId}
              >
                <div className="relative p-8 rounded-2xl bg-card/50 dark:bg-card/50 backdrop-blur-sm border border-border/50 dark:border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-105 hover:-translate-y-2 h-80 flex flex-col justify-between">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${metric.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Animated pattern background */}
                  <div className={`absolute inset-0 opacity-5 ${metric.bgPattern}`}>
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl"></div>
                  </div>
                  
                  {/* Value with animated counter effect */}
                  <div className="text-center relative z-10">
                    <AnimatedCounter 
                      end={metric.animatedValue.end}
                      prefix={metric.animatedValue.prefix}
                      suffix={metric.animatedValue.suffix}
                      duration={1500}
                      isVisible={isVisible}
                    />
                    <div className="text-foreground dark:text-foreground font-semibold mb-2">
                      {metric.label}
                    </div>
                    <div className="text-sm text-muted-foreground dark:text-muted-foreground">
                      {metric.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
