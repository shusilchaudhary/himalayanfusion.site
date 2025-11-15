import { Link } from 'wouter';
import Hero from '@/components/Hero';
import InfoSection from '@/components/InfoSection';
import MenuItem from '@/components/MenuItem';
import Testimonial from '@/components/Testimonial';
import { Button } from '@/components/ui/button';
import { Utensils, Music, Calendar, ChefHat, Wine, Sparkles } from 'lucide-react';

import heroImage from '@assets/generated_images/Restaurant_interior_hero_image_a6f83936.png';
import dishImage from '@assets/generated_images/Signature_dish_plating_58749fb9.png';
import appetizerImage from '@assets/generated_images/Appetizer_platter_menu_56413eea.png';
import dessertImage from '@assets/generated_images/Fusion_dessert_presentation_d266e284.png';
import bikashProfile from '@assets/bikash gurung_1763231891184.png';
import dikshyaProfile from '@assets/dikshya_shrestha_1763232063370.png';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={heroImage}
        title="Experience Himalayan Fusion"
        subtitle="Restaurant • Banquet"
        description="Where traditional Himalayan flavors meet modern culinary artistry in the heart of Kathmandu"
        ctaText="Make a Reservation"
        ctaLink="/reservations"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            <InfoSection
              icon={ChefHat}
              title="Authentic Cuisine"
              description="Traditional Himalayan recipes passed down through generations, prepared with the finest local ingredients and modern techniques."
            />
            <InfoSection
              icon={Music}
              title="Live Entertainment"
              description="Enjoy live music performances every weekend featuring traditional and contemporary Nepali artists in our elegant lounge."
            />
            <InfoSection
              icon={Wine}
              title="Craft Cocktails"
              description="Signature drinks crafted with premium spirits, exotic spices, and Himalayan-inspired ingredients by our expert mixologists."
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <p className="text-primary text-xs sm:text-sm md:text-base font-medium mb-2 sm:mb-2.5 md:mb-3 tracking-wide uppercase">Culinary Excellence</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-3 sm:mb-3.5 md:mb-4">
              Signature Dishes
            </h2>
            <p className="text-sm sm:text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Discover our chef's carefully curated selection of traditional and fusion delicacies
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8 mb-8 sm:mb-10 md:mb-12">
            <MenuItem
              name="Himalayan Momo Platter"
              description="Handcrafted dumplings filled with spiced chicken, served with three signature chutneys: tomato-sesame, cilantro-mint, and fiery chili oil"
              price="NPR 850"
              category="Appetizer"
              isSpicy={true}
              image={appetizerImage}
            />
            <MenuItem
              name="Everest Tandoori"
              description="Succulent lamb marinated in yogurt and Himalayan spices, slow-cooked in our traditional clay oven, served with mint raita and naan"
              price="NPR 1,650"
              category="Main Course"
              image={dishImage}
            />
            <MenuItem
              name="Saffron Kheer"
              description="Creamy rice pudding infused with cardamom and saffron, topped with pistachios, almonds, and edible gold leaf"
              price="NPR 550"
              category="Dessert"
              isVegetarian={true}
              image={dessertImage}
            />
          </div>

          <div className="text-center">
            <Link href="/menu">
              <Button size="lg" data-testid="button-view-menu">
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <p className="text-primary text-xs sm:text-sm md:text-base font-medium mb-2 sm:mb-2.5 md:mb-3 tracking-wide uppercase">What Our Guests Say</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            <Testimonial
              quote="There's nothing more satisfying than indulging in delicious food and refreshing beverages that delight the senses and nourish the soul. From savory starters to sweet desserts, and from vibrant juices to rich coffees, great food and drink bring people together and create memorable experiences."
              author="Bikash Gurung"
              role="Food Critic, Kathmandu Post"
              rating={5}
              image={bikashProfile}
            />
            <Testimonial
              quote="It is a nice place to hangout. It is located in 3rd floor so you can get a good view of the outside location. Food here is quiet amazing. The food quantity is of good portion. I had ordered pasta and the taste was nice sausy with a kick of spice and lots of chicken. The drinks here is amazing too. I had drank peach ice tea ani iced mocha.. thoes both were good and price also reasonable. Overall good food and place. Yes i do recommend this place for gatherings, group of friends, dates, or even going there single."
              author="Dikshya Shrestha"
              role="Local Food Blogger"
              rating={5}
              expandable={true}
              maxLength={200}
              image={dikshyaProfile}
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-18 md:py-24 lg:py-32 bg-secondary text-secondary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 mx-auto mb-4 sm:mb-5 md:mb-6 text-secondary-foreground" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 sm:mb-5 md:mb-6">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-7 md:mb-8 text-secondary-foreground/90">
            Reserve your table today and embark on a culinary journey through the Himalayas
          </p>
          <Link href="/reservations">
            <Button size="lg" variant="outline" className="text-base px-8 border-secondary-foreground/20 hover:bg-secondary-foreground/10" data-testid="button-reserve-cta">
              Make a Reservation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
