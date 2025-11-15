import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    toast({
      title: 'Message Sent!',
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div>
        <Label htmlFor="name" className="text-sm sm:text-base">Full Name *</Label>
        <Input
          id="name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          data-testid="input-name"
          className="mt-1.5 sm:mt-2"
        />
      </div>
      
      <div>
        <Label htmlFor="email" className="text-sm sm:text-base">Email Address *</Label>
        <Input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          data-testid="input-email"
          className="mt-1.5 sm:mt-2"
        />
      </div>
      
      <div>
        <Label htmlFor="phone" className="text-sm sm:text-base">Phone Number</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          data-testid="input-phone"
          className="mt-1.5 sm:mt-2"
        />
      </div>
      
      <div>
        <Label htmlFor="message" className="text-sm sm:text-base">Message *</Label>
        <Textarea
          id="message"
          required
          rows={6}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          data-testid="input-message"
          className="mt-1.5 sm:mt-2"
        />
      </div>
      
      <Button type="submit" size="lg" className="w-full text-sm sm:text-base" data-testid="button-submit">
        Send Message
      </Button>
    </form>
  );
}
