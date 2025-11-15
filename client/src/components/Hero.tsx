import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

interface HeroProps {
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  height?: string;
  overlay?: boolean;
}

export default function Hero({
  image,
  title,
  subtitle,
  description,
  ctaText,
  ctaLink,
  height = 'min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[80vh]',
  overlay = true,
}: HeroProps) {
  return (
    <div className={`relative ${height} flex items-center justify-center overflow-hidden`}>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      )}
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl py-12 sm:py-14 md:py-16">
        {subtitle && (
          <p className="text-primary text-xs sm:text-sm md:text-base font-medium mb-3 sm:mb-4 tracking-wide uppercase" data-testid="text-hero-subtitle">
            {subtitle}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white mb-4 sm:mb-6 leading-tight" data-testid="text-hero-title">
          {title}
        </h1>
        {description && (
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-description">
            {description}
          </p>
        )}
        {ctaText && ctaLink && (
          <Link href={ctaLink}>
            <Button 
              size="lg" 
              className="text-sm sm:text-base px-6 sm:px-8 backdrop-blur-md bg-primary/90 hover:bg-primary border border-primary-border"
              data-testid="button-hero-cta"
            >
              {ctaText}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
