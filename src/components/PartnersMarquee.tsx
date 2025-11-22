import { useState } from "react";

interface PartnerLogo {
  name: string;
  logo: string;
  alt: string;
}

const PartnersMarquee = () => {
  const partners: PartnerLogo[] = [
    {
      name: "Palo Alto Networks",
      logo: "/partners/palo-alto-networks.png",
      alt: "Palo Alto Networks Logo",
    },
    {
      name: "CHECK POINT",
      logo: "/partners/check-point.png",
      alt: "CHECK POINT Logo",
    },
    {
      name: "KnowBe4",
      logo: "/partners/knowbe4.png",
      alt: "KnowBe4 Logo",
    },
    {
      name: "Fortinet",
      logo: "/partners/fortinet.png",
      alt: "Fortinet Logo",
    },
  ];

  // Duplicar os parceiros para criar efeito infinito suave (2 cópias = movimento de 50%)
  const duplicatedPartners = [...partners, ...partners];

  return (
    <div className="relative w-full overflow-hidden py-6">
      {/* Gradiente de fade nas extremidades - usando a cor de fundo preto do footer */}
      <div 
        className="absolute left-0 top-0 h-full w-40 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, #0a0a0a 0%, #0a0a0a 38%, transparent 100%)'
        }}
      />
      <div 
        className="absolute right-0 top-0 h-full w-40 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to left, #0a0a0a 0%, #0a0a0a 30%, transparent 100%)'
        }}
      />

      {/* Container do marquee */}
      <div className="flex animate-marquee will-change-transform">
        {duplicatedPartners.map((partner, index) => (
          <PartnerLogoItem key={`${partner.name}-${index}`} partner={partner} />
        ))}
      </div>
    </div>
  );
};

interface PartnerLogoItemProps {
  partner: PartnerLogo;
}

const PartnerLogoItem = ({ partner }: PartnerLogoItemProps) => {
    const [imageError, setImageError] = useState(false);
  
    return (
      <div className="flex-shrink-0 mx-16 lg:mx-20 flex items-center justify-center">
        <div className="relative w-32 h-16 lg:w-40 lg:h-20 flex items-center justify-center">
          {!imageError ? (
            <img
              src={partner.logo}
              alt={partner.alt}
              className="max-w-full max-h-full object-contain 
                         opacity-80  hover:opacity-100 
                         hover:scale-110 
                         transition-all duration-500 ease-out
                         drop-shadow-2x1"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="text-sm font-medium text-gray-500">
              {partner.name}
            </span>
          )}
        </div>
      </div>
    );
  };

export default PartnersMarquee;

