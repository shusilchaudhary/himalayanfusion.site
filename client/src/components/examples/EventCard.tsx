import EventCard from '../EventCard';
import eventImage from '@assets/generated_images/Live_music_event_cc92a8cf.png';

export default function EventCardExample() {
  return (
    <div className="max-w-md p-6">
      <EventCard
        title="Live Acoustic Night"
        description="Join us for an intimate evening of traditional Nepali music blended with contemporary acoustic sounds. Featuring local artists and special performances."
        date={new Date('2025-02-14')}
        time="7:00 PM - 10:00 PM"
        location="Himalayan Fusion Lounge"
        category="Live Music"
        image={eventImage}
        onRSVP={() => console.log('RSVP clicked')}
      />
    </div>
  );
}
