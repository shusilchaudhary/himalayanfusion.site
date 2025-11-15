import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  category?: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  image?: string;
}

export default function MenuItem({
  name,
  description,
  price,
  category,
  isVegetarian,
  isSpicy,
  image,
}: MenuItemProps) {
  return (
    <Card className="hover-elevate active-elevate-2 overflow-hidden h-full flex flex-col">
      {image && (
        <div className="h-40 sm:h-48 overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-3 sm:gap-3.5 md:gap-4 mb-2 sm:mb-2.5 md:mb-3">
          <h3 className="text-base sm:text-lg md:text-xl font-serif font-semibold text-foreground" data-testid={`text-item-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {name}
          </h3>
          <span className="text-sm sm:text-base md:text-lg font-semibold text-primary whitespace-nowrap" data-testid={`text-item-price-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {price}
          </span>
        </div>
        
        <p className="text-sm md:text-base text-muted-foreground mb-3 leading-relaxed flex-1" data-testid={`text-item-description-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {category && (
            <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${category.toLowerCase()}`}>
              {category}
            </Badge>
          )}
          {isVegetarian && (
            <Badge variant="outline" className="text-xs border-green-600 text-green-700" data-testid="badge-vegetarian">
              Vegetarian
            </Badge>
          )}
          {isSpicy && (
            <Badge variant="outline" className="text-xs border-red-600 text-red-700" data-testid="badge-spicy">
              Spicy
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
