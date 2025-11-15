import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import logoImage from '@assets/ChatGPT Image Nov 10, 2025, 04_35_45 AM_1763191084279.png';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/menu', label: 'Menu' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/careers', label: 'Careers' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#F6F1E7] border-b border-border shadow-lg">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24 sm:h-28 md:h-36 lg:h-44 gap-2 sm:gap-4">
          <Link href="/" data-testid="link-home">
            <div className="bg-[#F6F1E7] p-2 rounded-md">
              <img 
                src={logoImage} 
                alt="The Himalayan Fusion - Restro & Banquet" 
                className="h-20 sm:h-24 md:h-32 lg:h-40 w-auto object-contain cursor-pointer transition-transform hover:scale-105" 
                data-testid="link-logo"
              />
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-1 flex-wrap">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? 'default' : 'ghost'}
                  size="default"
                  data-testid={`link-${link.label.toLowerCase()}`}
                  className="text-base"
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          <div className="hidden md:block xl:hidden">
            <Link href="/reservations">
              <Button size="default" data-testid="button-reserve-tablet" className="text-sm">
                Reserve
              </Button>
            </Link>
          </div>

          <div className="hidden xl:block">
            <Link href="/reservations">
              <Button size="default" data-testid="button-reserve" className="text-base">
                Make Reservation
              </Button>
            </Link>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="xl:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu-toggle">
                {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <div className="flex flex-col gap-3 mt-8">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <Button
                      variant={location === link.href ? 'default' : 'ghost'}
                      className="w-full justify-start text-lg"
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-link-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
                <Link href="/reservations">
                  <Button
                    className="w-full mt-4"
                    onClick={() => setIsOpen(false)}
                    data-testid="mobile-button-reserve"
                  >
                    Make Reservation
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
