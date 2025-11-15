import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TestimonialProps {
  quote: string;
  author: string;
  role?: string;
  rating: number;
  expandable?: boolean;
  maxLength?: number;
  image?: string;
}

export default function Testimonial({ quote, author, role, rating, expandable = false, maxLength = 150, image }: TestimonialProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const shouldTruncate = expandable && quote.length > maxLength;
  const displayQuote = shouldTruncate && !isExpanded 
    ? quote.substring(0, maxLength) + '...' 
    : quote;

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
        
        <blockquote className="text-sm sm:text-base text-foreground mb-3 sm:mb-4 leading-relaxed italic flex-1">
          "{displayQuote}"
        </blockquote>
        
        {shouldTruncate && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs sm:text-sm text-primary hover:underline mb-3 sm:mb-4 text-left font-medium"
            data-testid="button-see-more"
          >
            {isExpanded ? 'See Less' : 'See More'}
          </button>
        )}
        
        <div className="flex items-center gap-3 sm:gap-4">
          {image && (
            <img 
              src={image} 
              alt={author}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-primary/20"
            />
          )}
          <div>
            <p className="font-semibold text-sm sm:text-base text-foreground" data-testid={`text-testimonial-author-${author.toLowerCase().replace(/\s+/g, '-')}`}>{author}</p>
            {role && <p className="text-xs sm:text-sm text-muted-foreground" data-testid="text-testimonial-role">{role}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
