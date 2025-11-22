import { GraduationCap, Code, Bug, Database, Brain, Search, Shield } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

const AcademySection = () => {
  const courses = [
    {
      icon: Shield,
      title: "SOC Analyst",
      level: "Intermediário",
      description: "Formação completa em operações de Security Operations Center.",
      duration: "40h",
      topics: ["SIEM Operations", "Threat Detection", "Incident Response", "Log Analysis"],
    },
    {
      icon: Code,
      title: "Web Penetration Testing",
      level: "Avançado",
      description: "Técnicas avançadas de teste de penetração em aplicações web.",
      duration: "60h",
      topics: ["OWASP Top 10", "SQL Injection", "XSS Attacks", "API Security"],
    },
    {
      icon: Bug,
      title: "Malware Analysis",
      level: "Avançado",
      description: "Análise e engenharia reversa de malware e ameaças avançadas.",
      duration: "50h",
      topics: ["Static Analysis", "Dynamic Analysis", "Reverse Engineering", "Threat Intel"],
    },
    {
      icon: Database,
      title: "Application Security",
      level: "Intermediário",
      description: "Desenvolvimento seguro e análise de segurança de aplicações.",
      duration: "45h",
      topics: ["Secure SDLC", "Code Review", "AppSec Testing", "DevSecOps"],
    },
    {
      icon: Search,
      title: "Digital Forensics",
      level: "Avançado",
      description: "Investigação forense digital e análise de evidências.",
      duration: "55h",
      topics: ["Evidence Collection", "Memory Forensics", "Disk Analysis", "Timeline Analysis"],
    },
    {
      icon: Brain,
      title: "Threat Intelligence",
      level: "Intermediário",
      description: "Produção e análise de inteligência sobre ameaças cibernéticas.",
      duration: "40h",
      topics: ["CTI Fundamentals", "OSINT", "Threat Hunting", "IOC Analysis"],
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Avançado":
        return "bg-destructive/20 text-destructive border-destructive/50";
      case "Intermediário":
        return "bg-primary/20 text-primary-glow border-primary/50";
      default:
        return "bg-muted text-muted-foreground border-muted";
    }
  };

  return (
    <section id="academia" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          icon={GraduationCap}
          title="ACADEMIA AETOS"
          subtitle="Formação Especializada de Elite"
          badge="Certificações e cursos de nível profissional"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {courses.map((course, index) => (
            <Card 
              key={index}
              className="group relative p-6 bg-card border-primary/20 hover:border-primary-glow/50 transition-all duration-300 hover:shadow-glow overflow-hidden"
            >
              {/* Military Badge Corner */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/10 rotate-45" />
              
              {/* Content */}
              <div className="relative space-y-4">
                {/* Icon & Level Badge */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:border-primary-glow/50 transition-colors">
                    <course.icon className="w-6 h-6 text-primary-glow" />
                  </div>
                  <Badge className={`${getLevelColor(course.level)} text-xs font-semibold`}>
                    {course.level}
                  </Badge>
                </div>

                {/* Title & Duration */}
                <div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary-glow transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{course.duration} de formação</p>
                </div>

                {/* Description */}
                <p className="text-sm text-foreground/80">
                  {course.description}
                </p>

                {/* Topics */}
                <div className="pt-2 border-t border-primary/20">
                  <p className="text-xs text-muted-foreground mb-2">Tópicos principais:</p>
                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-2 py-1 rounded bg-primary/5 border border-primary/20 text-foreground/70"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Interessado em formação especializada?</p>
          <button 
            onClick={() => {
              const element = document.getElementById("contacto");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 bg-primary hover:bg-primary-glow text-primary-foreground font-semibold rounded-lg border border-primary-glow/50 shadow-lg hover:shadow-glow transition-all"
          >
            Solicitar Informações
          </button>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
