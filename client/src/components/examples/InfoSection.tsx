import InfoSection from '../InfoSection';
import { Utensils, Music, Award } from 'lucide-react';

export default function InfoSectionExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <InfoSection
        icon={Utensils}
        title="Authentic Cuisine"
        description="Traditional Himalayan recipes passed down through generations, prepared with the finest local ingredients."
      />
      
      <InfoSection
        icon={Music}
        title="Live Entertainment"
        description="Enjoy live music performances every weekend featuring traditional and contemporary Nepali artists."
      />
      
      <InfoSection
        icon={Award}
        title="Award Winning"
        description="Recognized as one of Kathmandu's premier dining destinations with multiple culinary awards."
      />
    </div>
  );
}
