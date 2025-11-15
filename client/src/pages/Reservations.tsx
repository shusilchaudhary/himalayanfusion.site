import Hero from '@/components/Hero';
import ReservationForm from '@/components/ReservationForm';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, MapPin, Phone, Info } from 'lucide-react';

import diningImage from '@assets/generated_images/Private_dining_room_eb7e4b31.png';

export default function Reservations() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={diningImage}
        title="Reserve Your Table"
        subtitle="Reservations"
        description="Experience exceptional dining in an elegant atmosphere"
        height="h-[50vh]"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                Make a Reservation
              </h2>
              <p className="text-muted-foreground mb-8">
                We recommend booking in advance, especially for weekend dinners and special occasions. 
                Walk-ins are welcome subject to availability.
              </p>
              
              <ReservationForm />
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">Opening Hours</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span className="font-medium text-foreground">Monday - Friday</span>
                          <span data-testid="hours-weekday">11:00 AM - 11:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-foreground">Saturday - Sunday</span>
                          <span data-testid="hours-weekend">10:00 AM - 12:00 AM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-foreground">Kitchen Closes</span>
                          <span>30 mins before closing</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">Location</h3>
                      <p className="text-sm text-muted-foreground mb-3" data-testid="text-address">
                        Himalayan Fusion<br />
                        Samakhusi, Kathmandu 44600<br />
                        Nepal
                      </p>
                      <a 
                        href="https://maps.google.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                        data-testid="link-directions"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">Contact</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p>
                          <span className="font-medium text-foreground">Phone:</span>{' '}
                          <a href="tel:+97714567890" className="hover:text-primary" data-testid="link-phone">
                            +977 1-4567890
                          </a>
                        </p>
                        <p>
                          <span className="font-medium text-foreground">Email:</span>{' '}
                          <a href="mailto:reservations@himalayanfusion.com" className="hover:text-primary" data-testid="link-email">
                            reservations@himalayanfusion.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-secondary text-secondary-foreground">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Info className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Private Dining</h3>
                      <p className="text-sm text-secondary-foreground/90 mb-3">
                        Planning a special event? Our private dining room accommodates up to 20 guests 
                        with a customized menu and dedicated service.
                      </p>
                      <a 
                        href="mailto:events@himalayanfusion.com" 
                        className="text-sm font-medium hover:underline"
                        data-testid="link-private-dining"
                      >
                        Inquire about Private Dining →
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
