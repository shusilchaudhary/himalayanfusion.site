import Hero from '@/components/Hero';
import EventCard from '@/components/EventCard';

import eventImage from '@assets/generated_images/Live_music_event_cc92a8cf.png';

export default function Events() {
  const upcomingEvents = [
    {
      title: "Live Acoustic Night",
      description: "Join us for an intimate evening of traditional Nepali music blended with contemporary acoustic sounds. Featuring local artists and special performances that celebrate our cultural heritage.",
      date: new Date('2025-02-14'),
      time: "7:00 PM - 10:00 PM",
      location: "Himalayan Fusion Lounge",
      category: "Live Music",
      image: eventImage
    },
    {
      title: "Valentine's Special Dinner",
      description: "Celebrate love with a specially curated 5-course tasting menu featuring our finest fusion dishes. Complimentary champagne and live violin performance included.",
      date: new Date('2025-02-14'),
      time: "6:00 PM - 11:00 PM",
      location: "Main Dining Room",
      category: "Special Event",
      image: eventImage
    },
    {
      title: "Whiskey Tasting Experience",
      description: "Discover rare and premium whiskeys from around the world paired with gourmet appetizers. Learn from our master sommelier about flavor profiles and tasting techniques.",
      date: new Date('2025-02-21'),
      time: "8:00 PM - 10:30 PM",
      location: "Premium Bar",
      category: "Tasting Event"
    },
    {
      title: "Sunday Jazz Brunch",
      description: "Relax with live jazz performances while enjoying our extensive brunch buffet featuring international and Himalayan breakfast favorites. Family-friendly atmosphere.",
      date: new Date('2025-02-23'),
      time: "10:00 AM - 2:00 PM",
      location: "Main Dining Room",
      category: "Brunch & Music",
      image: eventImage
    },
    {
      title: "Chef's Table Experience",
      description: "An exclusive evening with Chef Rajesh Thapa as he prepares a 7-course molecular gastronomy menu tableside. Limited to 8 guests. Advance booking required.",
      date: new Date('2025-03-01'),
      time: "7:00 PM - 10:00 PM",
      location: "Private Chef's Table",
      category: "Exclusive Dining"
    },
    {
      title: "Holi Color Festival Celebration",
      description: "Celebrate the festival of colors with special Holi-inspired dishes, traditional sweets, and live folk music performances. A joyful family event!",
      date: new Date('2025-03-14'),
      time: "12:00 PM - 6:00 PM",
      location: "Garden Terrace",
      category: "Cultural Festival",
      image: eventImage
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={eventImage}
        title="Events & Entertainment"
        subtitle="What's Happening"
        description="Live music, special celebrations, and culinary experiences"
        height="h-[50vh]"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Upcoming Events
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From live performances to exclusive dining experiences, there's always something special happening at Himalayan Fusion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

          <div className="mt-16 p-8 bg-card rounded-lg border border-border text-center">
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">
              Host Your Event With Us
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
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
