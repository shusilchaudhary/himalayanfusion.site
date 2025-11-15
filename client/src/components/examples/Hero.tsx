import Hero from '../Hero';
import heroImage from '@assets/generated_images/Restaurant_interior_hero_image_a6f83936.png';

export default function HeroExample() {
  return (
    <Hero
      image={heroImage}
      title="Experience Himalayan Fusion"
      subtitle="Restaurant • Bar • Lounge"
      description="Where traditional Himalayan flavors meet modern culinary artistry in the heart of Kathmandu"
      ctaText="Make a Reservation"
      ctaLink="/reservations"
    />
  );
}
