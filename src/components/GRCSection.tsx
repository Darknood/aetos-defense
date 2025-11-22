import { FileText, Scale, Shield } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ServiceCard from "./ServiceCard";

const GRCSection = () => {
  const services = [
    {
      icon: Shield,
      title: "Compliance Regulatório",
      description: "Evite multas milionárias e durma tranquilo. Conformidade total sem sobrecarregar sua equipe.",
      features: [
        "Diagnóstico completo + roadmap de conformidade",
        "DPO as-a-Service + todas as políticas e relatórios prontos para auditoria",
        "Suporte contínuo NIS2",
      ],
      detailsLink: "/servico/nis2-consulting",
    },
    {
      icon: Scale,
      title: "Gestão de Vulnerabilidades",
      description: "Pare de correr atrás de vulnerabilidades. Tenha risco priorizado por impacto real no negócio e correção.",
      features: [
        "Scanning 24×7 de toda a infraestrutura",
        "Priorização automática por risco de negócio + dashboard executivo.",
        "Assessoria técnica hands-on até o fechamento das vulnerabilidades críticas.",
      ],
      detailsLink: "/servico/grc-risk",
    },
    {
      icon: FileText,
      title: "GRC TEAM",
      description: "Um departamento inteiro de GRC sênior dedicado à sua empresa por fração do custo de contratar.",
      features: [
        "DPO + analistas de compliance, risco e vulnerabilidades 100% alocados",
        "Reuniões semanais + relatórios mensais.",
        "Escala de 20h a 160h/mês – sem vínculo empregatício",
      ],
      detailsLink: "/servico/rgpd-privacy",
    },
  ];

  return (
    <section id="grc" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          icon={Scale}
          title="GOVERNANÇA, RISCO & CONFORMIDADE"
          subtitle="Alinhamento Estratégico"
          badge="Navegação segura pelo ambiente regulatório"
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

export default GRCSection;
