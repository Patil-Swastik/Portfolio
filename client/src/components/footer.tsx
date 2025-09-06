import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  

  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-muted-foreground" data-testid="footer-copyright">
              &copy; 2024 Swastik Patil. Crafted with passion and code.
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <Button
              variant="link"
              onClick={() => scrollToSection("home")}
              className="text-muted-foreground hover:text-primary transition-colors p-0"
              data-testid="footer-back-to-top"
            >
              Back to Top
            </Button>
            
          </div>
        </div>
      </div>
    </footer>
  );
}
