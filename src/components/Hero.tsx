import { Shield, Target, Zap } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero-cyber-defense.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Cyber Defense Command Center" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0 animate-grid-fade" 
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }} 
        />
      </div>

      {/* Scan Line Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary-glow to-transparent animate-scan opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary bg-card/50 backdrop-blur-sm">
            <Shield className="w-4 h-4 text-primary-glow" />
            <span className="text-sm font-medium text-primary-glow">Elite Cyber Defense</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="text-glow-intense">DEFESA DIGITAL</span>
            <br />
            <span className="text-primary-glow animate-text-glow">DE ELITE</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto">
            Proteção cibernética de nível militar. Antecipação, precisão e vigilância constante.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 border border-primary/30 backdrop-blur-sm">
              <Target className="w-4 h-4 text-primary-glow" />
              <span className="text-sm">Offensive Security</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 border border-primary/30 backdrop-blur-sm">
              <Shield className="w-4 h-4 text-primary-glow" />
              <span className="text-sm">Defensive Operations</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 border border-primary/30 backdrop-blur-sm">
              <Zap className="w-4 h-4 text-primary-glow" />
              <span className="text-sm">Threat Intelligence</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary-glow text-primary-foreground font-semibold px-8 border border-primary-glow/50 shadow-lg hover:shadow-glow transition-all"
              onClick={() => scrollToSection("servicos")}
            >
              Explorar Serviços
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary-glow/50 text-primary-glow hover:bg-primary/10 font-semibold px-8"
              onClick={() => scrollToSection("academia")}
            >
              Academia Aetos
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-card font-semibold px-8"
              onClick={() => scrollToSection("contacto")}
            >
              Contactar
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
