import { Link } from 'wouter';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SiTripadvisor } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">
              Himalayan Fusion
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Experience the perfect blend of traditional Himalayan flavors with modern culinary artistry.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/p/The-Himalayan-Fusion-Restro-100095686595086/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" data-testid="link-facebook">
                  <Facebook className="h-4 w-4" />
                </Button>
              </a>
              <a href="https://www.instagram.com/explore/locations/829132639/himalayan-fusion-restro-and-bar/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" data-testid="link-instagram">
                  <Instagram className="h-4 w-4" />
                </Button>
              </a>
              <a href="https://www.tripadvisor.com/Restaurant_Review-g8455211-d21291119-Reviews-Himalayan_Fusion_Restaurant_And_Bar-New_Lynn_North_Island.html" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" data-testid="link-tripadvisor">
                  <SiTripadvisor className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: '/menu', label: 'Menu' },
                { href: '/events', label: 'Events' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/careers', label: 'Careers' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid={`footer-link-${link.label.toLowerCase()}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <span data-testid="text-address">Samakhusi, Kathmandu, Nepal</span>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span data-testid="text-phone">+977-01-4974440</span>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span data-testid="text-email">info@himalayanfusion.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Opening Hours</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-sm">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-foreground font-medium">Mon - Fri</p>
                  <p className="text-muted-foreground" data-testid="text-hours-weekday">11:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm ml-8">
                <div>
                  <p className="text-foreground font-medium">Sat - Sun</p>
                  <p className="text-muted-foreground" data-testid="text-hours-weekend">10:00 AM - 12:00 AM</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Newsletter</label>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="text-sm"
                  data-testid="input-newsletter"
                />
                <Button size="sm" data-testid="button-subscribe">Subscribe</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 Himalayan Fusion. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors" data-testid="link-privacy">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors" data-testid="link-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
