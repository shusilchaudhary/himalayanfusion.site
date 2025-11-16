import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function ReservationForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    specialRequests: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Failed to submit reservation');
      }

      toast({
        title: 'Reservation Request Received!',
        description: "We'll confirm your reservation via email shortly.",
      });
      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '', specialRequests: '' });
    } catch (error) {
      console.error('Failed to submit reservation:', error);
      toast({
        title: 'Failed to Submit',
        description: 'Please try again or call us directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <Label htmlFor="res-name" className="text-sm sm:text-base">Full Name *</Label>
          <Input
            id="res-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            data-testid="input-reservation-name"
            className="mt-1.5 sm:mt-2"
          />
        </div>
        
        <div>
          <Label htmlFor="res-email" className="text-sm sm:text-base">Email Address *</Label>
          <Input
            id="res-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            data-testid="input-reservation-email"
            className="mt-1.5 sm:mt-2"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <Label htmlFor="res-phone" className="text-sm sm:text-base">Phone Number *</Label>
          <Input
            id="res-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            data-testid="input-reservation-phone"
            className="mt-1.5 sm:mt-2"
          />
        </div>
        
        <div>
          <Label htmlFor="res-guests" className="text-sm sm:text-base">Number of Guests *</Label>
          <Select
            value={formData.guests}
            onValueChange={(value) => setFormData({ ...formData, guests: value })}
          >
            <SelectTrigger id="res-guests" className="mt-1.5 sm:mt-2" data-testid="select-guests">
              <SelectValue placeholder="Select guests" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Guest</SelectItem>
              <SelectItem value="2">2 Guests</SelectItem>
              <SelectItem value="3">3 Guests</SelectItem>
              <SelectItem value="4">4 Guests</SelectItem>
              <SelectItem value="5">5 Guests</SelectItem>
              <SelectItem value="6">6 Guests</SelectItem>
              <SelectItem value="7+">7+ Guests</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <Label htmlFor="res-date" className="text-sm sm:text-base">Preferred Date *</Label>
          <Input
            id="res-date"
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            data-testid="input-reservation-date"
            className="mt-1.5 sm:mt-2"
          />
        </div>
        
        <div>
          <Label htmlFor="res-time" className="text-sm sm:text-base">Preferred Time *</Label>
          <Select
            value={formData.time}
            onValueChange={(value) => setFormData({ ...formData, time: value })}
          >
            <SelectTrigger id="res-time" className="mt-1.5 sm:mt-2" data-testid="select-time">
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="11:00">11:00 AM</SelectItem>
              <SelectItem value="12:00">12:00 PM</SelectItem>
              <SelectItem value="13:00">1:00 PM</SelectItem>
              <SelectItem value="14:00">2:00 PM</SelectItem>
              <SelectItem value="18:00">6:00 PM</SelectItem>
              <SelectItem value="19:00">7:00 PM</SelectItem>
              <SelectItem value="20:00">8:00 PM</SelectItem>
              <SelectItem value="21:00">9:00 PM</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div>
        <Label htmlFor="res-requests" className="text-sm sm:text-base">Special Requests</Label>
        <Textarea
          id="res-requests"
          rows={4}
          placeholder="Dietary restrictions, seating preferences, celebration details..."
          value={formData.specialRequests}
          onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
          data-testid="input-special-requests"
          className="mt-1.5 sm:mt-2"
        />
      </div>
      
      <Button type="submit" size="lg" className="w-full text-sm sm:text-base" data-testid="button-submit-reservation" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Request Reservation'}
      </Button>
    </form>
  );
}
