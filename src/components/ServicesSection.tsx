import { Crosshair, Shield, Search } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ServiceCard from "./ServiceCard";

const ServicesSection = () => {
  const services = [
    {
      icon: Crosshair,
      title: "Offensive Security",
      description: "Simule ataques reais para encontrar e corrigir vulnerabilidades antes que os cibercriminosos as explorem.",
      features: [
        "Pentests Interno e Externo",
        "Vulnerability Assessment",
        "Red Team Operations",
      ],
      detailsLink: "/servico/offensive-security",
    },
    {
      icon: Shield,
      title: "Defensive Operations",
      description: "Com o nosso SOC proprietário e automações inteligentes desenvolvidas in-house, eliminamos até 85 % do tempo de triagem dos analistas.",
      features: [
        "Security Operations Center",
        "Incident Response",
        
      ],
      detailsLink: "/servico/defensive-operations",
    },
    {
      icon: Search,
      title: "Emergency Cyber Incident Response",
      description: "Em ciberataques, tempo é dinheiro. Nossa equipe de elite age com precisão para dominar o caos, eliminar a ameaça e restaurar suas operações rapidamente.",
      features: [
        "Equipe de Resposta Rápida",
        "Contenção, Investigação, Recuperação e Remediação",
      ],
      detailsLink: "/servico/investigacao-digital",
    },
  ];

  return (
    <section id="servicos" className="py-20 relative">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} className="w-full h-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeader
          icon={Crosshair}
          title="SERVIÇOS TÉCNICOS DE DEFESA"
          subtitle="Linha de Frente"
          badge="Capacidade técnica profunda com metodologias comprovadas"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
