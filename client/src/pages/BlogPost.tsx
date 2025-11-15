import { useRoute } from 'wouter';
import Hero from '@/components/Hero';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User } from 'lucide-react';
import { format } from 'date-fns';

import blogImage from '@assets/generated_images/Himalayan_spices_and_ingredients_467630f5.png';

export default function BlogPost() {
  const [, params] = useRoute('/blog/:slug');

  const post = {
    title: 'The Art of Himalayan Spices: A Journey Through Flavor',
    category: 'Culinary Guide',
    author: 'Chef Rajesh Thapa',
    publishDate: new Date('2025-01-20'),
    readTime: '8 min read',
    image: blogImage,
    content: `
The Himalayan region is not just a geographical marvel; it's a treasure trove of culinary heritage, where spices tell stories of ancient trade routes, cultural exchanges, and generations of cooking wisdom. Today, we embark on a journey through the aromatic world of Himalayan spices that form the backbone of our cuisine at Himalayan Fusion.

## The Foundation: Timur Pepper

Timur, also known as Sichuan pepper's Himalayan cousin, is perhaps the most distinctive spice in Nepali cooking. This tiny peppercorn creates a unique tingling sensation on the palate, not quite numbness, but a pleasant buzz that awakens the senses. We use timur extensively in our momo fillings and as a finishing touch on grilled meats, where its citrusy notes and slight floral aroma complement rich, fatty dishes beautifully.

Harvesting timur is a labor of love. The berries are hand-picked in autumn from wild bushes that cling to hillsides, then carefully dried in the sun. When toasted and ground fresh, timur releases an intoxicating fragrance that instantly transports you to mountain villages.

## The Warmth of Methi

Fenugreek, or methi, brings a distinctive sweet-bitter complexity to our dishes. The dried leaves add depth to curries and dal, while the seeds, when tempered in hot oil, release a nutty aroma that forms the foundation of many traditional gravies. At Himalayan Fusion, we source our methi from organic farms in the Terai region, where the warm climate produces leaves with exceptional flavor concentration.

What makes methi truly special is its versatility. Fresh methi leaves can be sautéed as a vegetable, dried leaves add aromatic depth to bread doughs, and the seeds are essential in pickles and spice blends. Our butter chicken owes much of its character to the careful balance of dried methi leaves added at just the right moment.

## Turmeric: Golden Medicine

No Himalayan kitchen is complete without turmeric, the golden spice that stains everything it touches but rewards with incredible health benefits and earthy flavor. We use fresh turmeric root whenever possible, grating it into marinades and pastes for a brighter, more pungent flavor than dried powder can provide.

Our suppliers bring us turmeric from small farms in eastern Nepal, where the rhizomes grow plump and aromatic in rich, well-drained soil. The difference between fresh and dried turmeric is remarkable – fresh has a floral, slightly ginger-like quality that elevates simple dishes into something extraordinary.

## Cardamom: The Queen of Spices

Green cardamom pods are Himalayan cooking's secret weapon. We crack them open to release the tiny black seeds inside, then grind them fresh for each service. The resulting powder adds a sweet, floral complexity to both savory dishes and desserts. Our saffron kheer wouldn't be complete without freshly ground cardamom adding its sophisticated perfume.

Black cardamom, larger and smokier, plays a different role. We use it in rich meat curries and rice dishes, where its camphor-like notes and smoky aroma add depth and character. The pods are dried over wood fires, which gives them their distinctive taste – a reminder of traditional cooking methods still practiced in mountain villages.

## Building Flavor: The Art of Spice Blending

What separates good cooking from great cooking is understanding how spices work together. At Himalayan Fusion, we create several custom spice blends that form the foundation of our menu. Our garam masala contains thirteen different spices, each toasted separately to its optimal point before grinding and blending.

The secret lies in proportions and freshness. Whole spices retain their oils and potency far longer than pre-ground versions. We grind spices in small batches throughout the day, ensuring every dish benefits from the full aromatic potential of these precious ingredients.

## Sourcing and Sustainability

We're committed to sourcing our spices directly from small farmers and cooperatives throughout Nepal. This ensures not only superior quality but also supports rural communities and preserves traditional farming methods. Many of our spice suppliers are families who have been cultivating and processing these ingredients for generations, using sustainable practices that respect both land and tradition.

## Conclusion

Himalayan spices are more than ingredients; they're a connection to our cultural heritage and the land that nurtures us. Each spice carries within it the story of the soil, the climate, the hands that harvested it, and the wisdom of generations. When you dine with us, you're experiencing this rich tapestry of flavor, tradition, and innovation.

Come visit Himalayan Fusion and taste how these ancient spices create contemporary magic on your plate. Your palate will thank you for the journey.
    `
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={post.image}
        title={post.title}
        height="h-[60vh]"
        overlay={true}
      />

      <article className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-8">
            <Badge className="mb-4" data-testid="badge-post-category">{post.category}</Badge>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span data-testid="text-post-author">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span data-testid="text-post-date">{format(post.publishDate, 'MMMM d, yyyy')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span data-testid="text-post-readtime">{post.readTime}</span>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="text-foreground leading-relaxed space-y-6">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('##')) {
                  return (
                    <h2 key={index} className="text-2xl md:text-3xl font-serif font-semibold text-foreground mt-12 mb-4">
                      {paragraph.replace('##', '').trim()}
                    </h2>
                  );
                }
                return paragraph.trim() && (
                  <p key={index} className="text-muted-foreground">
                    {paragraph.trim()}
                  </p>
                );
              })}
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-border">
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-6">
              About the Author
            </h3>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">{post.author}</p>
                <p className="text-sm text-muted-foreground">
                  Head Chef at Himalayan Fusion with over 15 years of experience in Himalayan and fusion cuisine. 
                  Passionate about preserving traditional recipes while exploring modern culinary techniques.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
