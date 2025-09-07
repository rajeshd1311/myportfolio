export default function ImpactMetrics() {
  const metrics = [
    { value: "3", label: "0-1 Products Shipped", testId: "products-metric" },
    { value: "50M+", label: "Users Served Personalized Recommendations", testId: "users-metric" },
    { value: "$400M+", label: "Revenue Impact", testId: "revenue-metric" },
    { value: "20+", label: "Cross-functional Teams Led", testId: "teams-metric" },
  ];

  return (
    <section className="py-20 bg-muted/50 dark:bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div 
              key={metric.label}
              className={`text-center fade-in stagger-${index + 1}`}
              data-testid={metric.testId}
            >
              <div className="text-4xl font-bold text-accent dark:text-accent mb-2">
                {metric.value}
              </div>
              <div className="text-muted-foreground dark:text-muted-foreground">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
