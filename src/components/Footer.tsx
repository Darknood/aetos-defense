import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";
import AetosLogo from "./AetosLogo";
import PartnersMarquee from "./PartnersMarquee";

const Footer = () => {
  return (
    <footer id="contacto" className="relative bg-[#0a0a0a] border-t border-primary/20 pt-16 pb-8">
      {/* Background Grid */}
     
 {/* Parceiros - Marquee Infinito */}
 <div className="py-8 border-t border-primary/20">
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-primary-glow text-center mb-4">Nossos Parceiros</h4>
            <PartnersMarquee />
          </div>
        </div>
        <div className="absolute inset-0 opacity-5">
        <div style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }} className="w-full h-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <AetosLogo size="md" />
            <p className="text-sm text-muted-foreground">
              Defesa Digital de Elite. Proteção cibernética de nível militar com antecipação, precisão e vigilância constante.
            </p>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="font-bold text-primary-glow mb-4">Serviços</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Offensive Security</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Defensive Operations</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">GRC & Compliance</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Threat Intelligence</li>
            </ul>
          </div>

          {/* Academia */}
          <div>
            <h3 className="font-bold text-primary-glow mb-4">Academia Aetos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary-glow cursor-pointer transition-colors">SOC Analyst</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Web Penetration Testing</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Malware Analysis</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Digital Forensics</li>
              <li className="hover:text-primary-glow cursor-pointer transition-colors">Threat Intelligence</li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-bold text-primary-glow mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-primary-glow mt-0.5 flex-shrink-0" />
                <span>contact@aetosdefense.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-primary-glow mt-0.5 flex-shrink-0" />
                <span>+351 918 215 520</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary-glow mt-0.5 flex-shrink-0" />
                <span>Porto, Portugal</span>
              </li>
            </ul>
          </div>
        </div>

       

     
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Aetos Defense. Todos os direitos reservados.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              className="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center hover:border-primary-glow hover:bg-primary/10 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 text-primary-glow" />
            </a>
            <a 
              href="#" 
              className="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center hover:border-primary-glow hover:bg-primary/10 transition-all"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4 text-primary-glow" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
