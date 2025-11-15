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
  height = 'h-[80vh]',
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
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-12 max-w-4xl">
        {subtitle && (
          <p className="text-primary text-sm sm:text-base font-medium mb-4 tracking-wide uppercase" data-testid="text-hero-subtitle">
            {subtitle}
          </p>
        )}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6" data-testid="text-hero-title">
          {title}
        </h1>
        {description && (
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-description">
            {description}
          </p>
        )}
        {ctaText && ctaLink && (
          <Link href={ctaLink}>
            <Button 
              size="lg" 
              className="text-base px-8 backdrop-blur-md bg-primary/90 hover:bg-primary border border-primary-border"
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
