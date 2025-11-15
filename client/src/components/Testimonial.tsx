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
    <Card className="hover-elevate">
      <CardContent className="p-8">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < rating ? 'fill-primary text-primary' : 'text-muted'
              }`}
            />
          ))}
        </div>
        
        <blockquote className="text-base text-foreground mb-6 leading-relaxed italic">
          "{quote}"
        </blockquote>
        
        <div>
          <p className="font-semibold text-foreground" data-testid={`text-testimonial-author-${author.toLowerCase().replace(/\s+/g, '-')}`}>{author}</p>
          {role && <p className="text-sm text-muted-foreground" data-testid="text-testimonial-role">{role}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
