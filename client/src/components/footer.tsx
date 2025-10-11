import { Mail, Linkedin, Twitter, Github, FileText } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/rajesh-dutta-aipm1311/", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/rajesh_dutta", label: "Twitter" },
    { icon: Github, href: "https://github.com/rajesh-dutta", label: "GitHub" },
    { icon: FileText, href: "https://medium.com/@rajesh-dutta", label: "Medium" },
    { icon: Mail, href: "mailto:rajesh@rajesh-dutta.com", label: "Email" },
  ];

  return (
    <footer className="py-12 border-t border-border dark:border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="text-xl font-bold text-foreground dark:text-foreground">Rajesh Dutta</span>
            <span className="text-muted-foreground dark:text-muted-foreground">Senior Product Manager</span>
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
          <p>&copy; 2025 Rajesh Dutta. All rights reserved. | Built with passion for AI and great products.</p>
        </div>
      </div>
    </footer>
  );
}
