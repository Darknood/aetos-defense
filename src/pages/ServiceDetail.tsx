import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Shield, Crosshair, Search, Users, Mail, Swords, FileCheck, Lock, Database, Eye, Target, Bug } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

// Service data structure
const servicesData: Record<string, {
  icon: any;
  title: string;
  description: string;
  fullDescription: string;
  benefits: string[];
  methodology: string[];
  deliverables: string[];
}> = {
  "offensive-security": {
    icon: Crosshair,
    title: "Offensive Security",
    description: "Simulação de ataques reais para identificar vulnerabilidades antes dos adversários.",
    fullDescription: "Os nossos serviços de Offensive Security utilizam as mais avançadas técnicas de hacking ético para simular ataques reais contra a sua infraestrutura. Através de metodologias comprovadas e certificadas internacionalmente, identificamos vulnerabilidades críticas antes que atacantes maliciosos as descubram.",
    benefits: [
      "Identificação proativa de vulnerabilidades críticas",
      "Validação da eficácia dos controlos de segurança existentes",
      "Conformidade com normas e regulamentos de segurança",
      "Redução do risco de incidentes de segurança",
      "Relatórios detalhados com recomendações práticas"
    ],
    methodology: [
      "Reconhecimento e mapeamento de ativos",
      "Análise de vulnerabilidades e exploração controlada",
      "Elevação de privilégios e movimento lateral",
      "Documentação detalhada de descobertas",
      "Briefing executivo e técnico"
    ],
    deliverables: [
      "Relatório técnico completo de vulnerabilidades",
      "Relatório executivo com análise de risco",
      "Plano de remediação priorizado",
      "Sessão de debriefing com equipas técnicas",
      "Reteste após implementação de correções"
    ]
  },
  "defensive-operations": {
    icon: Shield,
    title: "Defensive Operations",
    description: "Monitorização contínua e resposta rápida a incidentes de segurança.",
    fullDescription: "O nosso Security Operations Center (SOC) opera 24/7/365, fornecendo monitorização contínua, deteção avançada de ameaças e resposta rápida a incidentes. Combinamos tecnologia de ponta com expertise humana especializada para proteger a sua organização contra ameaças emergentes.",
    benefits: [
      "Monitorização contínua 24/7 de toda a infraestrutura",
      "Deteção precoce de ameaças e anomalias",
      "Resposta rápida e coordenada a incidentes",
      "Redução do tempo de deteção e resposta (MTTD/MTTR)",
      "Conformidade com requisitos regulatórios de monitorização"
    ],
    methodology: [
      "Implementação e configuração de SIEM avançado",
      "Desenvolvimento de casos de uso e regras de correlação",
      "Monitorização contínua e triagem de alertas",
      "Investigação e resposta a incidentes",
      "Análise forense e contenção de ameaças"
    ],
    deliverables: [
      "Dashboard executivo em tempo real",
      "Relatórios mensais de atividade do SOC",
      "Alertas e notificações de incidentes",
      "Relatórios de incidentes investigados",
      "Recomendações de melhoria contínua"
    ]
  },
  "investigacao-digital": {
    icon: Search,
    title: "Investigação Digital",
    description: "Análise forense profunda para compreender e remediar incidentes.",
    fullDescription: "Os nossos especialistas em Digital Forensics realizam investigações forenses profundas para descobrir a verdadeira extensão e impacto de incidentes de segurança. Utilizamos ferramentas e metodologias de nível judicial para preservar evidências e construir uma linha temporal completa dos eventos.",
    benefits: [
      "Compreensão completa do escopo do incidente",
      "Preservação forense de evidências digitais",
      "Identificação de indicadores de comprometimento (IOCs)",
      "Suporte para processos legais e regulatórios",
      "Prevenção de incidentes futuros similares"
    ],
    methodology: [
      "Aquisição forense de evidências digitais",
      "Análise de memória volátil e disco",
      "Reconstrução de linha temporal de eventos",
      "Análise de malware e artefactos maliciosos",
      "Documentação para fins legais e técnicos"
    ],
    deliverables: [
      "Relatório forense detalhado",
      "Cadeia de custódia de evidências",
      "Linha temporal completa do incidente",
      "Indicadores de comprometimento (IOCs)",
      "Recomendações de remediação e prevenção"
    ]
  },
  "security-awareness": {
    icon: Users,
    title: "Security Awareness",
    description: "Capacitação de colaboradores como primeira linha de defesa.",
    fullDescription: "Transforme os seus colaboradores na primeira linha de defesa contra ameaças cibernéticas. Os nossos programas de Security Awareness são desenhados para criar uma cultura de segurança robusta, adaptados às necessidades específicas de cada função e nível de responsabilidade na organização.",
    benefits: [
      "Redução significativa de incidentes relacionados com erro humano",
      "Cultura organizacional de segurança fortalecida",
      "Conformidade com requisitos de formação regulatórios",
      "Colaboradores capacitados para identificar ameaças",
      "Métricas e KPIs de eficácia da formação"
    ],
    methodology: [
      "Avaliação de baseline de consciência de segurança",
      "Desenvolvimento de conteúdo customizado por função",
      "Formação interativa e gamificada",
      "Avaliações contínuas de conhecimento",
      "Campanhas de reforço e sensibilização"
    ],
    deliverables: [
      "Plataforma de formação online acessível 24/7",
      "Conteúdos customizados por função e nível",
      "Certificados de conclusão de formação",
      "Relatórios de progresso e métricas de eficácia",
      "Materiais de comunicação interna"
    ]
  },
  "phishing-simulations": {
    icon: Mail,
    title: "Phishing Simulations",
    description: "Simulações realistas para treinar identificação de ataques.",
    fullDescription: "As nossas campanhas de Phishing Simulation utilizam cenários realistas e atualizados para testar e treinar continuamente os colaboradores na identificação e reporte de tentativas de phishing. Através de simulações progressivas, desenvolvemos a capacidade de deteção da sua organização.",
    benefits: [
      "Avaliação real da resiliência ao phishing",
      "Identificação de colaboradores e departamentos vulneráveis",
      "Redução da taxa de cliques em emails maliciosos",
      "Aumento do reporte proativo de suspeitas",
      "Dados concretos sobre eficácia da formação"
    ],
    methodology: [
      "Planeamento de campanha e definição de templates",
      "Execução de simulações graduais de dificuldade",
      "Formação just-in-time para quem falha",
      "Análise comportamental e identificação de padrões",
      "Ajuste contínuo de dificuldade e cenários"
    ],
    deliverables: [
      "Campanhas de phishing mensais automatizadas",
      "Relatórios detalhados de resultados por campanha",
      "Dashboard de métricas em tempo real",
      "Formação automática para utilizadores vulneráveis",
      "Análise de tendências e recomendações"
    ]
  },
  "crisis-simulations": {
    icon: Swords,
    title: "Crisis Simulations",
    description: "Exercícios práticos de resposta a incidentes críticos.",
    fullDescription: "Prepare a sua organização para responder eficazmente a incidentes críticos através de exercícios realistas de simulação de crises. Os nossos Tabletop Exercises e Crisis Simulations testam processos, comunicações e capacidade de decisão sob pressão, identificando gaps antes de uma crise real.",
    benefits: [
      "Validação de planos de resposta a incidentes",
      "Identificação de gaps em processos e comunicações",
      "Treino realista de equipas de resposta",
      "Melhoria da coordenação inter-departamental",
      "Confiança e preparação para crises reais"
    ],
    methodology: [
      "Planeamento de cenário baseado em ameaças reais",
      "Execução de tabletop exercises com stakeholders",
      "Simulações técnicas hands-on para equipas",
      "Avaliação de tempos de resposta e decisões",
      "Debriefing detalhado e lições aprendidas"
    ],
    deliverables: [
      "Cenários customizados de simulação",
      "Relatório de avaliação de exercício",
      "Identificação de gaps e vulnerabilidades processuais",
      "Plano de ação de melhorias prioritizadas",
      "Documentação de lições aprendidas"
    ]
  },
  "nis2-consulting": {
    icon: FileCheck,
    title: "Consultoria NIS2",
    description: "Navegação na complexa diretiva NIS2 com assessoria especializada.",
    fullDescription: "A Diretiva NIS2 impõe requisitos rigorosos de cibersegurança a uma vasta gama de entidades. Os nossos consultores especializados orientam a sua organização através de todo o processo de conformidade, desde o gap analysis inicial até à implementação de controlos e preparação para auditorias.",
    benefits: [
      "Conformidade completa com requisitos NIS2",
      "Redução de risco de sanções regulatórias",
      "Implementação estruturada de controlos de segurança",
      "Documentação completa para auditorias",
      "Roadmap claro de implementação"
    ],
    methodology: [
      "Gap analysis face aos requisitos NIS2",
      "Identificação de requisitos aplicáveis à organização",
      "Desenvolvimento de roadmap de conformidade",
      "Implementação de controlos e processos",
      "Preparação para notificações e auditorias"
    ],
    deliverables: [
      "Relatório de gap analysis NIS2",
      "Roadmap de conformidade priorizado",
      "Documentação de políticas e procedimentos",
      "Templates de reporte de incidentes",
      "Suporte contínuo e atualizações regulatórias"
    ]
  },
  "rgpd-privacy": {
    icon: Lock,
    title: "RGPD e Privacidade",
    description: "Proteção de dados e conformidade com RGPD.",
    fullDescription: "Assegure a conformidade total com o RGPD e outras regulamentações de privacidade através da nossa consultoria especializada. Implementamos frameworks de proteção de dados robustos que equilibram requisitos legais com necessidades operacionais do negócio.",
    benefits: [
      "Conformidade completa com RGPD e regulamentações",
      "Proteção contra sanções significativas",
      "Fortalecimento da confiança de clientes e parceiros",
      "Processos claros de gestão de dados pessoais",
      "Capacidade de resposta a direitos dos titulares"
    ],
    methodology: [
      "Auditoria de tratamento de dados pessoais",
      "Implementação de privacy by design",
      "Desenvolvimento de documentação RGPD",
      "Implementação de processos de gestão de consentimentos",
      "Treino de equipas em privacidade de dados"
    ],
    deliverables: [
      "Inventário de tratamentos de dados pessoais",
      "Políticas de privacidade e proteção de dados",
      "Procedimentos de gestão de direitos dos titulares",
      "Avaliações de impacto (DPIA) quando aplicável",
      "Suporte contínuo de DPO (Data Protection Officer)"
    ]
  },
  "grc-risk": {
    icon: Database,
    title: "Gestão de Risco e Framework GRC",
    description: "Implementação de frameworks de governança, risco e conformidade.",
    fullDescription: "Estabeleça uma fundação sólida de Governance, Risk and Compliance (GRC) através da implementação de frameworks reconhecidos internacionalmente. Integramos gestão de risco cibernético com objetivos de negócio, fornecendo visibilidade executiva e controlo operacional.",
    benefits: [
      "Visão holística de riscos cibernéticos",
      "Alinhamento de segurança com objetivos de negócio",
      "Tomada de decisão baseada em risco",
      "Otimização de investimentos em segurança",
      "Demonstração de due diligence a stakeholders"
    ],
    methodology: [
      "Implementação de framework GRC (ISO 27001, NIST, etc.)",
      "Avaliação e quantificação de riscos cibernéticos",
      "Desenvolvimento de políticas e procedimentos",
      "Implementação de KRIs e KPIs de segurança",
      "Reporting executivo e gestão de terceiros"
    ],
    deliverables: [
      "Framework GRC implementado e documentado",
      "Registo de riscos e tratamentos",
      "Políticas de segurança da informação",
      "Dashboard executivo de riscos",
      "Programa de auditoria interna"
    ]
  },
  "zero-trust": {
    icon: Shield,
    title: "Design Zero Trust",
    description: "Arquitetura de segurança baseada em confiança zero.",
    fullDescription: "Transforme a sua arquitetura de segurança com os princípios Zero Trust: 'never trust, always verify'. Desenhamos e implementamos arquiteturas que assumem breach e verificam continuamente todos os acessos, eliminando confiança implícita em redes, utilizadores ou dispositivos.",
    benefits: [
      "Redução radical da superfície de ataque",
      "Proteção contra movimento lateral de atacantes",
      "Segurança adaptativa baseada em contexto",
      "Suporte para força de trabalho distribuída",
      "Preparação para cloud e trabalho remoto"
    ],
    methodology: [
      "Avaliação de maturidade Zero Trust",
      "Design de arquitetura Zero Trust customizada",
      "Implementação faseada de componentes",
      "Integração com infraestrutura existente",
      "Validação e otimização contínua"
    ],
    deliverables: [
      "Arquitetura Zero Trust detalhada",
      "Roadmap de implementação faseado",
      "Configuração de micro-segmentação",
      "Políticas de acesso adaptativo",
      "Documentação técnica completa"
    ]
  },
  "hardening": {
    icon: Lock,
    title: "Hardening e Arquitetura Segura",
    description: "Fortificação de sistemas e desenho de infraestrutura resiliente.",
    fullDescription: "Fortaleça a sua infraestrutura através de hardening sistemático de todos os componentes críticos. Aplicamos baselines de segurança reconhecidas internacionalmente (CIS, DISA STIGs) e desenhamos arquiteturas resilientes que resistem a ataques avançados.",
    benefits: [
      "Redução significativa de vulnerabilidades",
      "Conformidade com baselines de segurança",
      "Resiliência aumentada contra ataques",
      "Fundação sólida para controlos adicionais",
      "Redução de superfície de ataque"
    ],
    methodology: [
      "Auditoria de configurações de segurança",
      "Aplicação de baselines CIS/DISA",
      "Hardening de sistemas operativos e aplicações",
      "Implementação de defesa em profundidade",
      "Validação através de testes de penetração"
    ],
    deliverables: [
      "Baselines de hardening documentadas",
      "Scripts de configuração automatizada",
      "Relatório de conformidade com standards",
      "Arquitetura de segurança defensiva",
      "Runbooks de manutenção de hardening"
    ]
  },
  "xdr-siem": {
    icon: Eye,
    title: "Implementação XDR/SIEM",
    description: "Deteção e resposta estendida com correlação avançada.",
    fullDescription: "Implemente capacidades de deteção e resposta de última geração através de plataformas XDR e SIEM enterprise. Agregamos telemetria de toda a infraestrutura, aplicamos inteligência artificial para deteção de ameaças e orquestramos resposta automatizada.",
    benefits: [
      "Visibilidade unificada de toda a infraestrutura",
      "Deteção avançada com machine learning",
      "Resposta automatizada e orquestrada",
      "Redução de MTTD e MTTR",
      "Conformidade com requisitos de logging"
    ],
    methodology: [
      "Seleção e sizing de plataforma adequada",
      "Implementação e integração de fontes de dados",
      "Desenvolvimento de casos de uso e alertas",
      "Configuração de playbooks de resposta",
      "Tuning e otimização contínua"
    ],
    deliverables: [
      "Plataforma XDR/SIEM implementada e operacional",
      "Casos de uso e regras de correlação",
      "Playbooks de resposta automatizada",
      "Dashboards operacionais e executivos",
      "Documentação técnica e operacional"
    ]
  },
  "threat-intelligence": {
    icon: Target,
    title: "Cyber Threat Intelligence",
    description: "Inteligência acionável sobre ameaças emergentes e adversários.",
    fullDescription: "Antecipe ameaças através de Cyber Threat Intelligence estratégica, tática e operacional. Produzimos inteligência acionável sobre ameaças relevantes para o seu sector, TTPs de adversários e indicadores de comprometimento, permitindo defesa proativa.",
    benefits: [
      "Antecipação de ameaças antes do ataque",
      "Priorização baseada em ameaças reais",
      "Inteligência contextualizada ao seu sector",
      "Enriquecimento de capacidades de deteção",
      "Tomada de decisão informada por inteligência"
    ],
    methodology: [
      "Identificação de requisitos de inteligência",
      "Coleta de inteligência de múltiplas fontes",
      "Análise e produção de inteligência acionável",
      "Disseminação e integração com defesas",
      "Feedback e refinamento contínuo"
    ],
    deliverables: [
      "Relatórios de inteligência periódicos",
      "Feeds de indicadores de comprometimento",
      "Perfis de grupos de ameaça relevantes",
      "Alertas de ameaças emergentes",
      "Briefings executivos de ameaças"
    ]
  },
  "threat-hunting": {
    icon: Search,
    title: "Threat Hunting",
    description: "Caça proativa de ameaças ocultas na infraestrutura.",
    fullDescription: "Vá além da deteção passiva com Threat Hunting proativo. Os nossos hunters especializados utilizam hipóteses baseadas em inteligência e técnicas avançadas de análise para descobrir adversários que evadiram controlos de segurança tradicionais.",
    benefits: [
      "Descoberta de ameaças que evadiram deteção",
      "Redução de dwell time de atacantes",
      "Validação de eficácia de controlos",
      "Desenvolvimento de novas deteções",
      "Melhoria contínua de postura defensiva"
    ],
    methodology: [
      "Desenvolvimento de hipóteses baseadas em CTI",
      "Hunting através de análise de dados e anomalias",
      "Validação e investigação de descobertas",
      "Desenvolvimento de novas deteções",
      "Documentação e sharing de TTPs"
    ],
    deliverables: [
      "Relatórios de sessões de hunting",
      "Descobertas e incidentes identificados",
      "Novas regras de deteção desenvolvidas",
      "Recomendações de melhorias",
      "Métricas de eficácia de hunting"
    ]
  },
  "iocs-ttps": {
    icon: Bug,
    title: "IOCs & TTPs Analysis",
    description: "Análise profunda de indicadores e táticas de adversários.",
    fullDescription: "Compreenda profundamente as táticas, técnicas e procedimentos (TTPs) de adversários através de análise detalhada de indicadores de comprometimento (IOCs). Mapeamos comportamentos adversários ao framework MITRE ATT&CK e desenvolvemos deteções precisas.",
    benefits: [
      "Compreensão profunda de comportamentos adversários",
      "Deteções baseadas em comportamento vs. indicadores",
      "Inteligência acionável para defesa",
      "Capacidade de atribuição de ataques",
      "Prevenção de ataques futuros similares"
    ],
    methodology: [
      "Coleta e agregação de IOCs relevantes",
      "Análise de TTPs e mapeamento MITRE ATT&CK",
      "Desenvolvimento de deteções comportamentais",
      "Enriquecimento com contexto e inteligência",
      "Sharing com comunidade e parceiros"
    ],
    deliverables: [
      "Base de dados de IOCs enriquecidos",
      "Perfis de TTPs de adversários",
      "Mapeamento MITRE ATT&CK customizado",
      "Deteções desenvolvidas e implementadas",
      "Relatórios de análise de campanhas"
    ]
  }
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug || !servicesData[slug]) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Serviço não encontrado</h1>
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar à página inicial
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const service = servicesData[slug];
  const ServiceIcon = service.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
          <div className="absolute inset-0 opacity-5">
            <div style={{
              backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }} className="w-full h-full" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <Link to="/#servicos">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar aos Serviços
              </Button>
            </Link>

            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                  <ServiceIcon className="w-8 h-8 text-primary-glow" />
                </div>
                <h1 className="text-5xl font-bold text-foreground animate-text-glow">
                  {service.title}
                </h1>
              </div>
              
              <p className="text-2xl text-muted-foreground mb-8">
                {service.description}
              </p>

              <p className="text-lg text-foreground/90 leading-relaxed">
                {service.fullDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-primary-glow" />
                Benefícios
              </h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground/90">
                    <span className="text-primary-glow text-xl mt-1">▸</span>
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-primary-glow" />
                Metodologia
              </h2>
              <div className="space-y-6">
                {service.methodology.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center text-primary-glow font-bold">
                      {index + 1}
                    </div>
                    <p className="text-lg text-foreground/90 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables Section */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-primary-glow" />
                Entregáveis
              </h2>
              <ul className="space-y-4">
                {service.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground/90">
                    <span className="text-primary-glow text-xl mt-1">✓</span>
                    <span className="text-lg">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Interessado neste serviço?
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Entre em contacto connosco para discutir como podemos ajudar a sua organização.
              </p>
              <Button 
                asChild
                size="lg"
                className="bg-primary hover:bg-primary-glow text-primary-foreground font-semibold shadow-lg hover:shadow-glow transition-all"
              >
                <Link to="/#contacto">Solicitar Proposta</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
