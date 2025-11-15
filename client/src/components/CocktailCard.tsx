import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

interface CocktailCardProps {
  name: string;
  description: string;
  ingredients: string[];
  price: string;
  story?: string;
  isSignature?: boolean;
  image?: string;
}

export default function CocktailCard({
  name,
  description,
  ingredients,
  price,
  story,
  isSignature,
  image,
}: CocktailCardProps) {
  return (
    <Card className="hover-elevate active-elevate-2 overflow-hidden h-full flex flex-col">
      {image && (
        <div className="h-48 sm:h-56 overflow-hidden relative">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover"
          />
          {isSignature && (
            <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
              <Badge className="bg-primary/90 backdrop-blur-sm text-xs" data-testid="badge-signature">
                <Sparkles className="h-3 w-3 mr-1" />
                Signature
              </Badge>
            </div>
          )}
        </div>
      )}
      <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-3 sm:gap-4 mb-2 sm:mb-3">
          <h3 className="text-xl sm:text-2xl font-serif font-semibold text-foreground" data-testid={`text-cocktail-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {name}
          </h3>
          <span className="text-base sm:text-xl font-semibold text-primary whitespace-nowrap" data-testid={`text-cocktail-price-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {price}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed" data-testid={`text-cocktail-description-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        
        <div className="mb-4">
          <p className="text-xs font-medium text-foreground mb-2">Ingredients:</p>
          <p className="text-xs text-muted-foreground italic">
            {ingredients.join(' • ')}
          </p>
        </div>
        
        {story && (
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground italic leading-relaxed" data-testid={`text-cocktail-story-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              {story}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
