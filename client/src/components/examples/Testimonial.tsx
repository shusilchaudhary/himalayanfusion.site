import Testimonial from '../Testimonial';

export default function TestimonialExample() {
  return (
    <div className="max-w-2xl p-6 space-y-4">
      <Testimonial
        quote="The fusion of traditional Himalayan spices with modern techniques creates an unforgettable dining experience. Every dish tells a story!"
        author="Sarah Anderson"
        role="Food Critic"
        rating={5}
      />
      
      <Testimonial
        quote="Best momos in Kathmandu! The ambiance is perfect for special occasions, and the cocktails are absolutely divine."
        author="Priya Sharma"
        rating={5}
      />
    </div>
  );
}
