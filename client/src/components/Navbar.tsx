import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/menu', label: 'Menu' },
  { href: '/bar', label: 'Bar' },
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
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-2 sm:gap-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 sm:gap-3 cursor-pointer hover-elevate rounded-md px-2 sm:px-3 py-2">
              <div className="flex flex-col">
                <h1 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-primary">
                  Himalayan Fusion
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Restaurant • Bar • Lounge
                </p>
              </div>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-1 flex-wrap">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? 'default' : 'ghost'}
                  size="sm"
                  data-testid={`link-${link.label.toLowerCase()}`}
                  className={location === link.href ? '' : ''}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          <div className="hidden md:block xl:hidden">
            <Link href="/reservations">
              <Button size="sm" data-testid="button-reserve-tablet" className="text-xs sm:text-sm">
                Reserve
              </Button>
            </Link>
          </div>

          <div className="hidden xl:block">
            <Link href="/reservations">
              <Button size="default" data-testid="button-reserve">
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
                      className="w-full justify-start text-base"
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
