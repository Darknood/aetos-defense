import { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  badge?: string;
}

const SectionHeader = ({ icon: Icon, title, subtitle, badge }: SectionHeaderProps) => {
  return (
    <div className="text-center space-y-4 mb-12">
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary bg-card/50 backdrop-blur-sm">
          <Icon className="w-4 h-4 text-primary-glow" />
          <span className="text-sm font-medium text-primary-glow">{badge}</span>
        </div>
      )}
      
      <h2 className="text-4xl md:text-5xl font-bold text-glow">
        {title}
      </h2>
      
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        {subtitle}
      </p>
      
      {/* Decorative Line */}
      <div className="flex items-center justify-center gap-2 pt-2">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
        <div className="w-2 h-2 rounded-full bg-primary-glow animate-pulse-glow" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
      </div>
    </div>
  );
};

export default SectionHeader;
