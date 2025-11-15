import Hero from '@/components/Hero';
import ContactForm from '@/components/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

import heroImage from '@assets/generated_images/Restaurant_interior_hero_image_a6f83936.png';

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={heroImage}
        title="Get in Touch"
        subtitle="Contact Us"
        description="We'd love to hear from you"
        height="min-h-[350px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[40vh]"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4 sm:mb-5 md:mb-6">
                Send Us a Message
              </h2>
              <p className="text-sm md:text-base text-muted-foreground mb-6 sm:mb-7 md:mb-8">
                Have a question, feedback, or special request? Fill out the form and our team will get back to you within 24 hours.
              </p>
              
              <ContactForm />
            </div>

            <div className="space-y-4 sm:space-y-6">
              <Card>
                <CardContent className="p-5 sm:p-6">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3">Visit Us</h3>
                      <p className="text-muted-foreground mb-3" data-testid="text-visit-address">
                        Himalayan Fusion<br />
                        Samakhusi, Kathmandu 44600<br />
                        Nepal
                      </p>
                      <a 
                        href="https://maps.google.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                        data-testid="link-get-directions"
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
                      <h3 className="text-xl font-semibold text-foreground mb-3">Call Us</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <p>
                          <span className="font-medium text-foreground">Reservations:</span>{' '}
                          <a href="tel:+97714567890" className="hover:text-primary" data-testid="link-phone-reservations">
                            +977 1-4567890
                          </a>
                        </p>
                        <p>
                          <span className="font-medium text-foreground">General Inquiries:</span>{' '}
                          <a href="tel:+97714567891" className="hover:text-primary" data-testid="link-phone-general">
                            +977 1-4567891
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">Email Us</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <p>
                          <span className="font-medium text-foreground">General:</span>{' '}
                          <a href="mailto:info@himalayanfusion.com" className="hover:text-primary" data-testid="link-email-info">
                            info@himalayanfusion.com
                          </a>
                        </p>
                        <p>
                          <span className="font-medium text-foreground">Reservations:</span>{' '}
                          <a href="mailto:reservations@himalayanfusion.com" className="hover:text-primary" data-testid="link-email-reservations">
                            reservations@himalayanfusion.com
                          </a>
                        </p>
                        <p>
                          <span className="font-medium text-foreground">Events:</span>{' '}
                          <a href="mailto:events@himalayanfusion.com" className="hover:text-primary" data-testid="link-email-events">
                            events@himalayanfusion.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">Opening Hours</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between gap-8">
                          <span className="font-medium text-foreground">Monday - Friday</span>
                          <span data-testid="hours-contact-weekday">11:00 AM - 11:00 PM</span>
                        </div>
                        <div className="flex justify-between gap-8">
                          <span className="font-medium text-foreground">Saturday - Sunday</span>
                          <span data-testid="hours-contact-weekend">10:00 AM - 12:00 AM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="rounded-lg overflow-hidden h-48 sm:h-64 bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1!2d85.3!3d27.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQyJzAwLjAiTiA4NcKwMTgnMDAuMCJF!5e0!3m2!1sen!2snp!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Himalayan Fusion Location"
                  data-testid="map-embed"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
