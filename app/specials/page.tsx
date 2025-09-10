'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store';
import { loadSeedData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Star, Gift } from 'lucide-react';
import Link from 'next/link';

export default function SpecialsPage() {
  const { specials, setSpecials } = useStore();

  useEffect(() => {
    const data = loadSeedData();
    setSpecials(data.specials);
  }, [setSpecials]);

  const currentDate = new Date().toISOString().split('T')[0];

  const activeSpecials = specials.filter(special => {
    const startDate = special.start;
    const endDate = special.end;
    
    if (endDate) {
      return currentDate >= startDate && currentDate <= endDate;
    }
    
    return currentDate >= startDate;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Special Offers & Events</h1>
          <p className="text-lg text-gray-600">Don't miss out on our amazing deals and special events!</p>
        </div>

        {/* Current Specials */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Star className="text-yellow-500 mr-2" size={28} />
            Current Specials
          </h2>
          
          {activeSpecials.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Gift className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-500 text-lg">No current specials available.</p>
                <p className="text-gray-400 text-sm mt-2">Check back soon for new offers!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeSpecials.map((special) => (
                <Card key={special.id} className="border-2 border-red-200 bg-gradient-to-r from-red-50 to-yellow-50">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-red-700">{special.title}</span>
                      <Badge className="bg-red-600 text-white">Active</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{special.desc}</p>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar size={16} className="mr-1" />
                      <span>
                        Valid from {new Date(special.start).toLocaleDateString()}
                        {special.end ? ` to ${new Date(special.end).toLocaleDateString()}` : ' onwards'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Weekly Events */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Calendar className="text-blue-500 mr-2" size={28} />
            Weekly Events
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-blue-700">Monday Movie Night</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Enjoy classic movies on our big screen while you dine. Special movie-themed menu items available.
                </p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>Every Monday, 7:00 PM - 9:00 PM</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-green-700">Wednesday Wing Night</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Buy one order of wings, get the second for half price. Available with all our signature sauces.
                </p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>Every Wednesday, All Day</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="text-purple-700">Friday Live Music</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Local artists perform live music every Friday night. Great atmosphere for date night or friends gathering.
                </p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>Every Friday, 8:00 PM - 10:00 PM</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-orange-700">Saturday Brunch Special</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Extended brunch menu with bottomless coffee and special weekend pricing on breakfast items.
                </p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>Every Saturday, 10:00 AM - 2:00 PM</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-pink-200 bg-pink-50">
              <CardHeader>
                <CardTitle className="text-pink-700">Sunday Family Day</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Kids eat free with adult entrée purchase. Family-friendly atmosphere with activities for children.
                </p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>Every Sunday, All Day</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-indigo-200 bg-indigo-50">
              <CardHeader>
                <CardTitle className="text-indigo-700">Live Ice Cream Making</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Watch our chefs make fresh ice cream using liquid nitrogen. Interactive and delicious experience!
                </p>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>Weekends, 6:00 PM - 8:00 PM</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-red-600 to-red-700 text-white">
            <CardContent className="py-12">
              <h3 className="text-2xl font-bold mb-4">Ready to Join Us?</h3>
              <p className="text-lg mb-6 opacity-90">
                Book your table now or place an order to take advantage of our current specials!
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/reserve">
                  <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
                    <Calendar className="mr-2" size={20} />
                    Reserve Table
                  </Button>
                </Link>
                <Link href="/menu">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
                    View Menu
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}