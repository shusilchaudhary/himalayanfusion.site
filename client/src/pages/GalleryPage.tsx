import { useState } from 'react';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import { Button } from '@/components/ui/button';

import heroImage from '@assets/generated_images/Restaurant_interior_hero_image_a6f83936.png';
import img1 from '@assets/generated_images/Signature_dish_plating_58749fb9.png';
import img2 from '@assets/generated_images/Appetizer_platter_menu_56413eea.png';
import img3 from '@assets/generated_images/Signature_cocktail_photography_6a47482c.png';
import img4 from '@assets/generated_images/Restaurant_interior_hero_image_a6f83936.png';
import img5 from '@assets/generated_images/Premium_bar_interior_ffd93c3b.png';
import img6 from '@assets/generated_images/Fusion_dessert_presentation_d266e284.png';
import img7 from '@assets/generated_images/Private_dining_room_eb7e4b31.png';
import img8 from '@assets/generated_images/Himalayan_spices_and_ingredients_467630f5.png';
import img9 from '@assets/generated_images/Kitchen_team_collaboration_841e77b2.png';
import img10 from '@assets/generated_images/Live_music_event_cc92a8cf.png';

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const images = [
    { src: img1, alt: 'Signature dish beautifully plated', category: 'food' },
    { src: img2, alt: 'Himalayan momo platter', category: 'food' },
    { src: img3, alt: 'Signature cocktails', category: 'drinks' },
    { src: img4, alt: 'Restaurant interior', category: 'interior' },
    { src: img5, alt: 'Premium bar area', category: 'interior' },
    { src: img6, alt: 'Fusion dessert presentation', category: 'food' },
    { src: img7, alt: 'Private dining room', category: 'interior' },
    { src: img8, alt: 'Himalayan spices and ingredients', category: 'food' },
    { src: img9, alt: 'Our culinary team', category: 'team' },
    { src: img10, alt: 'Live music event', category: 'events' },
  ];

  const filteredImages = activeFilter === 'all' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'food', label: 'Food' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'interior', label: 'Interior' },
    { id: 'team', label: 'Team' },
    { id: 'events', label: 'Events' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={heroImage}
        title="Gallery"
        subtitle="Visual Journey"
        description="Explore the ambiance, cuisine, and experiences at Himalayan Fusion"
        height="min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[50vh]"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 md:gap-3 mb-8 sm:mb-10 md:mb-12">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? 'default' : 'outline'}
                onClick={() => setActiveFilter(filter.id)}
                data-testid={`filter-${filter.id}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>

          <Gallery images={filteredImages} columns={3} />
        </div>
      </section>
    </div>
  );
}
