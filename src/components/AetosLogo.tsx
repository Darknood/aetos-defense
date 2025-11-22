import { cn } from "@/lib/utils";

interface AetosLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const AetosLogo = ({ className, size = "md", showText = true }: AetosLogoProps) => {
  const sizeClasses = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16",
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const subtextSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Logo Graphic - Triângulo/Seta Estilizada */}
      <div className={cn("flex-shrink-0", sizeClasses[size])}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Triângulo maior (base sólida) */}
          <path
            d="M50 10 L90 85 L10 85 Z"
            fill="currentColor"
            className="text-foreground"
          />
          {/* Parallelogramo/trapezóide interno (cortado do triângulo) */}
          <path
            d="M50 25 L75 75 L25 75 L0 25 Z"
            fill="currentColor"
            className="text-background"
          />
        </svg>
      </div>

      {/* Texto da Logo */}
      {showText && (
        <div className="flex flex-col">
          <span className={cn("font-bold tracking-wider text-foreground", textSizeClasses[size])}>
            AETOS
          </span>
          <span className={cn("font-normal tracking-wide text-foreground/90", subtextSizeClasses[size])}>
            CYBERDEFENSE
          </span>
        </div>
      )}
    </div>
  );
};

export default AetosLogo;

