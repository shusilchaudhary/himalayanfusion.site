import Hero from '@/components/Hero';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Users, Target } from 'lucide-react';

import teamImage from '@assets/generated_images/Kitchen_team_collaboration_841e77b2.png';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={teamImage}
        title="Our Story"
        subtitle="About Us"
        description="A passion for Himalayan heritage and culinary innovation"
        height="h-[60vh]"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                Where Tradition Meets Innovation
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Nestled in the heart of Samakhusi, Kathmandu, Himalayan Fusion was born from a simple yet profound vision: to celebrate the rich culinary heritage of the Himalayas while embracing the artistry of modern gastronomy.
                </p>
                <p>
                  Our journey began in 2018 when Chef Rajesh Thapa, after years of training in renowned kitchens across Asia and Europe, returned home with a dream. He envisioned a space where the warmth of Nepali hospitality meets cutting-edge culinary techniques, where every dish tells a story of mountain peaks, ancient spice routes, and generations of tradition.
                </p>
                <p>
                  Today, Himalayan Fusion stands as more than just a restaurant. We are a destination for food lovers, a gathering place for celebrations, and a bridge between the timeless flavors of our ancestors and the innovative spirit of contemporary cuisine. Every ingredient is carefully sourced from local farmers and artisans who share our commitment to quality and sustainability.
                </p>
                <p>
                  From our handcrafted momos to our signature cocktails infused with Himalayan herbs, each creation on our menu reflects our dedication to authenticity, innovation, and the unforgettable dining experiences that bring people together.
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={teamImage} 
                alt="Our culinary team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-foreground">Our Mission</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To preserve and elevate Himalayan culinary traditions through innovative techniques, sustainable practices, and exceptional hospitality, creating memorable dining experiences that honor our heritage while embracing the future.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-foreground">Our Vision</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To become the premier destination for Himalayan fusion cuisine, recognized globally for our commitment to authenticity, innovation, and community. We aspire to inspire a new generation of culinary artists while staying rooted in tradition.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every dish we create and every guest we serve
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate text-center">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-foreground mb-3">Excellence</h4>
                <p className="text-sm text-muted-foreground">
                  Unwavering commitment to quality in every ingredient, every preparation, and every service interaction.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate text-center">
              <CardContent className="p-8">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-foreground mb-3">Authenticity</h4>
                <p className="text-sm text-muted-foreground">
                  Honoring traditional recipes and cooking methods while creating innovative fusion experiences.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate text-center">
              <CardContent className="p-8">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-foreground mb-3">Community</h4>
                <p className="text-sm text-muted-foreground">
                  Supporting local farmers, artisans, and creating a welcoming space for all to gather and celebrate.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
