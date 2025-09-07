import { Mail, Linkedin, Twitter, Github } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com/in/alexchen-pm", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/alexchen_pm", label: "Twitter" },
    { icon: Github, href: "https://github.com/alexchen", label: "GitHub" },
    { icon: Mail, href: "mailto:alex@alexchen-pm.com", label: "Email" },
  ];

  return (
    <footer className="py-12 border-t border-border dark:border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="text-xl font-bold text-foreground dark:text-foreground">Alex Chen</span>
            <span className="text-muted-foreground dark:text-muted-foreground">AI Product Manager</span>
          </div>
          
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
                  data-testid={`footer-${link.label.toLowerCase()}`}
                  aria-label={link.label}
                >
                  <IconComponent className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border dark:border-border text-center text-muted-foreground dark:text-muted-foreground">
          <p>&copy; 2024 Alex Chen. All rights reserved. | Built with passion for AI and great products.</p>
        </div>
      </div>
    </footer>
  );
}
