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
    <Card className="hover-elevate active-elevate-2 overflow-hidden">
      {image && (
        <div className="h-48 overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardContent className="p-6">
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="text-xl font-serif font-semibold text-foreground" data-testid={`text-item-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {name}
          </h3>
          <span className="text-lg font-semibold text-primary whitespace-nowrap" data-testid={`text-item-price-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {price}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 leading-relaxed" data-testid={`text-item-description-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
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
