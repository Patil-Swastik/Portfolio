import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import _1000113438_removebg_preview from "@assets/1000113438-removebg-preview.png";

export function HeroSection() {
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
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="gradient-text">Swastik</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A polymath student passionate about technology, design, and human psychology. 
              Currently pursuing Computer Engineering while exploring diverse interests from esports to business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all"
                data-testid="button-view-work"
              >
                View My Work
                <ArrowRight className="ml-2" size={16} />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center justify-center px-8 py-3 border border-border rounded-lg hover:bg-muted transition-all"
                data-testid="button-contact"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <img 
                src={_1000113438_removebg_preview} 
                alt="Swastik Patil - Professional Photo" 
                className="w-80 h-80 rounded-3xl object-cover shadow-2xl"
                data-testid="hero-photo"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-secondary to-accent rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
