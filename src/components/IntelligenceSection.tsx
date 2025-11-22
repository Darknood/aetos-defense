import { Radar, Target, TrendingUp } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ServiceCard from "./ServiceCard";

const IntelligenceSection = () => {
  const services = [
    {
      icon: Radar,
      title: "Chief Information Security Officer (vCISO)",
      description: "Diretor de cibersegurança para sua empresa.",
      features: [
        "Estratégia global de cibersegurança alinhada ao negócio e ao board",
        "Gestão de risco cibernético, arquitetura de segurança e resiliência.",
        "Participação em comitês de risco e auditoria",
      ],
      detailsLink: "/servico/threat-intelligence",
    },
    {
      icon: Target,
      title: "Data Protection Officer (vDPO)",
      description: "Advogado especializado em Proteção de Dados que atua como DPO externo (obrigatório RGPD e NIS2).",
      features: [
        "Conformidade total GDPR",
        "Gestão de incidentes 72h e direitos dos titulares (DSAR)",
        "Representação oficial perante DPA",
      ],
      detailsLink: "/servico/threat-hunting",
    },
    {
      icon: TrendingUp,
      title: "Cybersecurity Lead",
      description: "O seu primeiro líder dedicado de cibersegurança.",
      features: [
        "Responsável único pela segurança operacional da empresa.",
        "Implementação e gestão hands-on de ferramentas, políticas e resposta a incidentes",
        "Reporting mensal direto ao CEO/board com dashboard executivo de risco",
      ],
      detailsLink: "/servico/iocs-ttps",
    },
  ];

  return (
    <section id="intelligence" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          icon={Radar}
          title="CYBER LEADERSHIP & ADVISORY"
          subtitle="Direção executiva externa em privacidade e cibersegurança"
          badge="Conformidade total · Sem coimas"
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

export default IntelligenceSection;
