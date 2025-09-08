import { useState, useEffect } from "react";
import { Menu, X, Linkedin, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    const handleScroll = () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 100) {
          current = section.getAttribute('id') || '';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.querySelector(sectionId);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#case-studies", label: "Case Studies" },
    { href: "#projects", label: "Projects" },
    { href: "#writing", label: "Writing" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/70 backdrop-blur-xl border-b border-border/50 dark:bg-card/70 dark:border-border/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection("#home")}
              className="text-xl font-bold font-display ai-text-gradient hover:scale-105 transition-transform duration-200"
              data-testid="logo-button"
            >
              Rajesh Dutta
            </button>
            <span className="ml-2 text-sm text-muted-foreground dark:text-muted-foreground">
              Senior Product Manager
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`transition-colors ${
                  activeSection === item.href.substring(1)
                    ? "text-accent dark:text-accent"
                    : "text-foreground hover:text-accent dark:text-foreground dark:hover:text-accent"
                }`}
                data-testid={`nav-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Social Icons */}
            <div className="flex items-center space-x-4 ml-6 border-l border-border dark:border-border pl-6">
              <a
                href="https://www.linkedin.com/in/rajesh-dutta-6a776b28/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
                data-testid="header-linkedin"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:mail.rajeshd1311@gmail.com"
                className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
                data-testid="header-email"
                aria-label="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://medium.com/@rajesh-dutta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
                data-testid="header-medium"
                aria-label="Medium Profile"
              >
                <FileText className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            {/* Mobile Social Icons */}
            <a
              href="https://www.linkedin.com/in/rajesh-dutta-6a776b28/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
              data-testid="mobile-header-linkedin"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:mail.rajeshd1311@gmail.com"
              className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
              data-testid="mobile-header-email"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://medium.com/@rajesh-dutta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
              data-testid="mobile-header-medium"
              aria-label="Medium Profile"
            >
              <FileText className="w-5 h-5" />
            </a>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border dark:bg-card dark:border-border">
          <div className="px-4 py-2 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`block w-full text-left py-2 transition-colors ${
                  activeSection === item.href.substring(1)
                    ? "text-accent dark:text-accent"
                    : "text-foreground hover:text-accent dark:text-foreground dark:hover:text-accent"
                }`}
                data-testid={`mobile-nav-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
