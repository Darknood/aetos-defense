import { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  detailsLink?: string;
}

const ServiceCard = ({ icon: Icon, title, description, features, detailsLink }: ServiceCardProps) => {
  return (
    <Card className="group relative p-6 bg-card border-primary/20 hover:border-primary-glow/50 transition-all duration-300 hover:shadow-glow overflow-hidden">
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-primary-glow/20 group-hover:border-primary-glow/50 transition-colors" />
      
      <div className="relative z-10 space-y-4">
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:border-primary-glow/50 transition-colors">
          <Icon className="w-6 h-6 text-primary-glow" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary-glow transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground">
          {description}
        </p>

        {/* Features List */}
        <ul className="space-y-2 pt-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-foreground/80">
              <span className="text-primary-glow mt-1">▸</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Learn More Button */}
        {detailsLink && (
          <div className="pt-4 border-t border-primary/20 mt-4">
            <Button 
              asChild
              variant="outline" 
              className="w-full border-primary/30 hover:border-primary-glow/50 hover:bg-primary/10 text-foreground hover:text-primary-glow transition-all"
            >
              <Link to={detailsLink}>Saiba Mais</Link>
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ServiceCard;
