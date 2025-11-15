import Hero from '@/components/Hero';
import EventCard from '@/components/EventCard';

import eventImage from '@assets/generated_images/Live_music_event_cc92a8cf.png';
import birthdayImage from '@assets/stock_images/young_woman_birthday_db937fe5.jpg';
import acousticNightImage from '@assets/generated_images/Live_acoustic_music_night_086762f8.png';
import valentinesDinnerImage from '@assets/generated_images/Valentine\'s_romantic_dinner_1737e2ba.png';
import whiskeyTastingImage from '@assets/generated_images/Whiskey_tasting_experience_69e931a5.png';
import jazzBrunchImage from '@assets/generated_images/Jazz_brunch_event_ba4afda5.png';
import chefsTableImage from '@assets/generated_images/Chef\'s_table_experience_e3a4a8cb.png';
import holiCelebrationImage from '@assets/generated_images/Holi_festival_celebration_41ef7343.png';

export default function Events() {
  const upcomingEvents = [
    {
      title: "Birthday Celebrations",
      description: "Make your special day unforgettable! Celebrate your birthday with family and friends in our elegant banquet hall. Custom menus, decorations, and dedicated service to make your celebration perfect.",
      date: new Date('2025-02-10'),
      time: "Available All Day",
      location: "Private Banquet Hall",
      category: "Birthday Party",
      image: birthdayImage
    },
    {
      title: "Live Acoustic Night",
      description: "Join us for an intimate evening of traditional Nepali music blended with contemporary acoustic sounds. Featuring local artists and special performances that celebrate our cultural heritage.",
      date: new Date('2025-02-14'),
      time: "7:00 PM - 10:00 PM",
      location: "Himalayan Fusion Lounge",
      category: "Live Music",
      image: acousticNightImage
    },
    {
      title: "Valentine's Special Dinner",
      description: "Celebrate love with a specially curated 5-course tasting menu featuring our finest fusion dishes. Complimentary champagne and live violin performance included.",
      date: new Date('2025-02-14'),
      time: "6:00 PM - 11:00 PM",
      location: "Main Dining Room",
      category: "Special Event",
      image: valentinesDinnerImage
    },
    {
      title: "Whiskey Tasting Experience",
      description: "Discover rare and premium whiskeys from around the world paired with gourmet appetizers. Learn from our master sommelier about flavor profiles and tasting techniques.",
      date: new Date('2025-02-21'),
      time: "8:00 PM - 10:30 PM",
      location: "Premium Bar",
      category: "Tasting Event",
      image: whiskeyTastingImage
    },
    {
      title: "Sunday Jazz Brunch",
      description: "Relax with live jazz performances while enjoying our extensive brunch buffet featuring international and Himalayan breakfast favorites. Family-friendly atmosphere.",
      date: new Date('2025-02-23'),
      time: "10:00 AM - 2:00 PM",
      location: "Main Dining Room",
      category: "Brunch & Music",
      image: jazzBrunchImage
    },
    {
      title: "Chef's Table Experience",
      description: "An exclusive evening with Chef Rajesh Thapa as he prepares a 7-course molecular gastronomy menu tableside. Limited to 8 guests. Advance booking required.",
      date: new Date('2025-03-01'),
      time: "7:00 PM - 10:00 PM",
      location: "Private Chef's Table",
      category: "Exclusive Dining",
      image: chefsTableImage
    },
    {
      title: "Holi Color Festival Celebration",
      description: "Celebrate the festival of colors with special Holi-inspired dishes, traditional sweets, and live folk music performances. A joyful family event!",
      date: new Date('2025-03-14'),
      time: "12:00 PM - 6:00 PM",
      location: "Garden Terrace",
      category: "Cultural Festival",
      image: holiCelebrationImage
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={eventImage}
        title="Events & Entertainment"
        subtitle="What's Happening"
        description="Live music, special celebrations, and culinary experiences"
        height="min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[50vh]"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-3 sm:mb-3.5 md:mb-4">
              Upcoming Events
            </h2>
            <p className="text-sm sm:text-base md:text-base text-muted-foreground max-w-2xl mx-auto px-4">
              From live performances to exclusive dining experiences, there's always something special happening at Himalayan Fusion
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {upcomingEvents.map((event, index) => (
              <EventCard
                key={index}
                title={event.title}
                description={event.description}
                date={event.date}
                time={event.time}
                location={event.location}
                category={event.category}
                image={event.image}
                onRSVP={() => console.log(`RSVP for ${event.title}`)}
              />
            ))}
          </div>

          <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-card rounded-lg border border-border text-center">
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-foreground mb-3 sm:mb-4">
              Host Your Event With Us
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-2xl mx-auto">
              Looking to host a private celebration, corporate event, or special occasion? 
              Our events team can help create a memorable experience tailored to your needs.
            </p>
            <a 
              href="mailto:events@himalayanfusion.com" 
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover-elevate active-elevate-2"
              data-testid="link-host-event"
            >
              Contact Events Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
