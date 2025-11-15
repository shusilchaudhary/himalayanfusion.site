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
      <CardContent className="p-8 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        
        <h3 className="text-2xl font-serif font-semibold text-foreground mb-4" data-testid={`text-info-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed" data-testid={`text-info-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
