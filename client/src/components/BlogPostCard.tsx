import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface BlogPostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishDate: Date;
  readTime: string;
  image: string;
  featured?: boolean;
}

export default function BlogPostCard({
  slug,
  title,
  excerpt,
  category,
  author,
  publishDate,
  readTime,
  image,
  featured = false,
}: BlogPostCardProps) {
  const cardClasses = featured
    ? 'hover-elevate active-elevate-2 overflow-hidden lg:col-span-2'
    : 'hover-elevate active-elevate-2 overflow-hidden';

  return (
    <Link href={`/blog/${slug}`}>
      <Card className={cardClasses} data-testid={`card-blog-${slug}`}>
        <div className={`overflow-hidden ${featured ? 'h-56 sm:h-72 md:h-80' : 'h-48 sm:h-56'}`}>
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
          />
        </div>
        <CardContent className="p-4 sm:p-6">
          <Badge variant="default" className="mb-2 sm:mb-3 text-xs" data-testid={`badge-category-${category.toLowerCase()}`}>
            {category}
          </Badge>
          
          <h3 className={`font-serif font-semibold text-foreground mb-2 sm:mb-3 ${featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`} data-testid={`text-post-title-${slug}`}>
            {title}
          </h3>
          
          <p className="text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3" data-testid={`text-post-excerpt-${slug}`}>
            {excerpt}
          </p>
          
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-muted-foreground">
            <span className="font-medium text-foreground" data-testid={`text-author-${slug}`}>{author}</span>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span data-testid={`text-date-${slug}`}>{format(publishDate, 'MMM d, yyyy')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span data-testid={`text-readtime-${slug}`}>{readTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
