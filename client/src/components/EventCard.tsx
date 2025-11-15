import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { format } from 'date-fns';

interface EventCardProps {
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  category: string;
  image?: string;
  onRSVP?: () => void;
}

export default function EventCard({
  title,
  description,
  date,
  time,
  location,
  category,
  image,
  onRSVP,
}: EventCardProps) {
  return (
    <Card className="hover-elevate active-elevate-2 overflow-hidden h-full flex flex-col">
      {image && (
        <div className="h-40 sm:h-48 overflow-hidden relative">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-primary text-primary-foreground px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-center">
            <p className="text-xl sm:text-2xl font-bold leading-none">{format(date, 'd')}</p>
            <p className="text-xs uppercase">{format(date, 'MMM')}</p>
          </div>
        </div>
      )}
      <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
        <Badge variant="secondary" className="mb-2 sm:mb-3 text-xs" data-testid={`badge-category-${category.toLowerCase()}`}>
          {category}
        </Badge>
        
        <h3 className="text-xl sm:text-2xl font-serif font-semibold text-foreground mb-2 sm:mb-3" data-testid={`text-event-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 sm:mb-4 flex-1" data-testid={`text-event-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        
        <div className="space-y-2 mb-4 sm:mb-6 text-xs sm:text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span data-testid="text-event-date">{format(date, 'EEEE, MMMM d, yyyy')}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span data-testid="text-event-time">{time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span data-testid="text-event-location">{location}</span>
          </div>
        </div>
        
        <Button onClick={onRSVP} className="w-full" data-testid="button-rsvp">
          RSVP Now
        </Button>
      </CardContent>
    </Card>
  );
}
