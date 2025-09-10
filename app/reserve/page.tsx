'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, Users, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

export default function ReservePage() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    partySize: '',
    name: '',
    phone: '',
    email: '',
    specialRequests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.partySize || !formData.name || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In a real app, this would send to your backend
    console.log('Reservation:', formData);
    
    toast.success('Reservation request submitted!', {
      description: 'We will call you within 30 minutes to confirm your reservation.'
    });
    
    setIsSubmitted(true);
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 11; hour <= 21; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const label = new Date(2024, 0, 1, hour, minute)
          .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        slots.push({ value: time, label });
      }
    }
    return slots;
  };

  const getMinDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-green-600" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Reservation Submitted!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your reservation request. We will call you at {formData.phone} within
              30 minutes to confirm your table for {formData.partySize} people on{' '}
              {new Date(formData.date).toLocaleDateString()} at {formData.time}.
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p><strong>Reservation Details:</strong></p>
              <p>Name: {formData.name}</p>
              <p>Date: {new Date(formData.date).toLocaleDateString()}</p>
              <p>Time: {formData.time}</p>
              <p>Party Size: {formData.partySize} people</p>
              {formData.email && <p>Email: {formData.email}</p>}
              {formData.specialRequests && <p>Special Requests: {formData.specialRequests}</p>}
            </div>
            <Button 
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  date: '', time: '', partySize: '', name: '', 
                  phone: '', email: '', specialRequests: ''
                });
              }}
              variant="outline"
              className="mt-6"
            >
              Make Another Reservation
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Reserve a Table</h1>
          <p className="text-lg text-gray-600">Book your table at Redvers Tap 'n Grill</p>
        </div>

        {/* Reservation Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="text-red-600" size={24} />
              <span>Reservation Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date" className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>Date *</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    min={getMinDate()}
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="flex items-center space-x-2">
                    <Clock size={16} />
                    <span>Time *</span>
                  </Label>
                  <Select value={formData.time} onValueChange={(value) => setFormData(prev => ({ ...prev, time: value }))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {generateTimeSlots().map((slot) => (
                        <SelectItem key={slot.value} value={slot.value}>
                          {slot.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Party Size */}
              <div>
                <Label htmlFor="partySize" className="flex items-center space-x-2">
                  <Users size={16} />
                  <span>Party Size *</span>
                </Label>
                <Select value={formData.partySize} onValueChange={(value) => setFormData(prev => ({ ...prev, partySize: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Number of people" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                      <SelectItem key={size} value={size.toString()}>
                        {size} {size === 1 ? 'person' : 'people'}
                      </SelectItem>
                    ))}
                    <SelectItem value="9+">9+ people (please call)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="flex items-center space-x-2">
                      <Phone size={16} />
                      <span>Phone Number *</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="flex items-center space-x-2">
                      <Mail size={16} />
                      <span>Email (optional)</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <Label htmlFor="specialRequests">Special Requests or Dietary Requirements</Label>
                <Textarea
                  id="specialRequests"
                  value={formData.specialRequests}
                  onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                  placeholder="Birthday celebration, dietary restrictions, accessibility needs, etc."
                  rows={4}
                  className="mt-1"
                />
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
              >
                Submit Reservation Request
              </Button>

              <div className="text-sm text-gray-500 text-center space-y-1">
                <p>* Required fields</p>
                <p>We will call you within 30 minutes to confirm your reservation.</p>
                <p>For immediate assistance, call us at (306) 408-0130</p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Restaurant Info */}
        <div className="mt-8 text-center">
          <div className="bg-gray-50 rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">Restaurant Hours</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-medium">Monday - Thursday</p>
                <p className="text-gray-600">10:00 AM - 10:00 PM</p>
              </div>
              <div>
                <p className="font-medium">Friday - Saturday</p>
                <p className="text-gray-600">10:00 AM - 11:00 PM</p>
              </div>
              <div>
                <p className="font-medium">Sunday</p>
                <p className="text-gray-600">11:00 AM - 9:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}