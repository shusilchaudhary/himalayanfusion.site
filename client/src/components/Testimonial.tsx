import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  role?: string;
  rating: number;
}

export default function Testimonial({ quote, author, role, rating }: TestimonialProps) {
  return (
    <Card className="hover-elevate h-full">
      <CardContent className="p-6 sm:p-8 flex flex-col">
        <div className="flex gap-1 mb-3 sm:mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 sm:h-5 sm:w-5 ${
                i < rating ? 'fill-primary text-primary' : 'text-muted'
              }`}
            />
          ))}
        </div>
        
        <blockquote className="text-sm sm:text-base text-foreground mb-4 sm:mb-6 leading-relaxed italic flex-1">
          "{quote}"
        </blockquote>
        
        <div>
          <p className="font-semibold text-sm sm:text-base text-foreground" data-testid={`text-testimonial-author-${author.toLowerCase().replace(/\s+/g, '-')}`}>{author}</p>
          {role && <p className="text-xs sm:text-sm text-muted-foreground" data-testid="text-testimonial-role">{role}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
