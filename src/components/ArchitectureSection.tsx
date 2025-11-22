import { Lock, Layers, Server } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ServiceCard from "./ServiceCard";

const ArchitectureSection = () => {
  const services = [
    {
      icon: Lock,
      title: "Value-Added Reseller - VAR",
      description: "Revenda especializada. Solução personalizada para a sua empresa.",
      features: [
        "XDR Implementation",
        "SIEM/SOAR Deployment",
        "WAF & DLP Solutions",
        "Email Protection",
      ],
      detailsLink: "/servico/zero-trust",
    },
    {
      icon: Server,
      title: "Threat Intelligence",
      description: "Monitoramento dark web em tempo real + alertas críticos com IoCs para bloquear.",
      features: [
        "Vazamento de Passwords DeepWeb/Darkweb",
        "Threat Hunting",
        "Brand monitoring",
        "Cyber Threat Intelligence ",
      ],
      detailsLink: "/servico/hardening",
    },
    {
      icon: Layers,
      title: "Security Awareness",
      description: "Faça dos seus colaboradores a sua defesa. Reduza 87% dos cliques em phishing com nossa metodologia comprovada de treinamento.",
      features: [
        "Phishing Simulations",
        "Security Awareness Training",
        "Crisis simulations",
      ],
      detailsLink: "/servico/xdr-siem",
    },
  ];

  return (
    <section id="arquitetura" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} className="w-full h-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeader
          icon={Layers}
          title="ECOSSISTEMA DE PROTEÇÃO AVANÇADA"
          subtitle="Soluções integradas, inteligência acionável e cultura de segurança"
          badge="A tríade essencial para uma defesa cibernética robusta"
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

export default ArchitectureSection;
