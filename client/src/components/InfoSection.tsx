import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface InfoSectionProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function InfoSection({ icon: Icon, title, description }: InfoSectionProps) {
  return (
    <Card className="hover-elevate active-elevate-2 text-center h-full">
      <CardContent className="p-5 sm:p-6 md:p-7 lg:p-8 flex flex-col items-center">
        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 rounded-full bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 md:mb-5 lg:mb-6">
          <Icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-9 lg:w-9 text-primary" />
        </div>
        
        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-2xl font-serif font-semibold text-foreground mb-2 sm:mb-3 md:mb-3 lg:mb-4" data-testid={`text-info-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        
        <p className="text-sm sm:text-base md:text-base lg:text-lg text-muted-foreground leading-relaxed" data-testid={`text-info-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
