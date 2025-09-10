import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Clock, Heart, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Redvers Biryani House</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            More than just a restaurant - we're a cornerstone of the Redvers community,
            bringing people together through exceptional food and warm hospitality.
          </p>
        </section>

        {/* Story Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Redvers Biryani House opened its doors with a simple mission: to create a welcoming
                  space where neighbors become friends and every meal feels like a celebration. Located
                  in the heart of Redvers, Saskatchewan, we've become a beloved gathering place for
                  locals and visitors alike.
                </p>
                <p>
                  Our kitchen brings together the best of comfort food classics and international
                  flavors, with a special focus on fresh, quality ingredients. From our signature
                  crispy chicken dishes to authentic Indian favorites, every item on our menu is
                  crafted with care and passion.
                </p>
                <p>
                  What started as a dream to serve great food has grown into something bigger -
                  a place where families celebrate milestones, friends catch up over coffee,
                  and the community comes together for special events and live entertainment.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg"
                alt="Restaurant interior"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-red-200 shadow-lg">
              <CardContent className="p-8">
                <Heart className="mx-auto text-red-600 mb-4" size={48} />
                <h3 className="text-xl font-semibold mb-3">Community First</h3>
                <p className="text-gray-600">
                  We believe in supporting our local community through partnerships with local
                  suppliers, sponsoring events, and creating a space where everyone feels welcome.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-red-200 shadow-lg">
              <CardContent className="p-8">
                <Award className="mx-auto text-red-600 mb-4" size={48} />
                <h3 className="text-xl font-semibold mb-3">Quality Excellence</h3>
                <p className="text-gray-600">
                  Every dish is prepared with the finest ingredients and attention to detail.
                  We never compromise on quality because our guests deserve the best.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-red-200 shadow-lg">
              <CardContent className="p-8">
                <Users className="mx-auto text-red-600 mb-4" size={48} />
                <h3 className="text-xl font-semibold mb-3">Family Atmosphere</h3>
                <p className="text-gray-600">
                  From our staff to our guests, we're all part of one big family. Every visit
                  should feel like coming home to friends who care about your experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Visit Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="mx-auto text-red-600 mb-3" size={32} />
                <h3 className="font-semibold text-lg mb-2">Location</h3>
                <p className="text-gray-600 text-sm">
                  19 Broadway Street<br />
                  Redvers, SK S0C 2H0<br />
                  Canada
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Phone className="mx-auto text-red-600 mb-3" size={32} />
                <h3 className="font-semibold text-lg mb-2">Phone</h3>
                <a 
                  href="tel:+13064080130"
                  className="text-red-600 hover:text-red-700 transition-colors"
                >
                  (306) 408-0130
                </a>
                <p className="text-gray-600 text-sm mt-1">
                  Call for reservations<br />
                  or takeout orders
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="mx-auto text-red-600 mb-3" size={32} />
                <h3 className="font-semibold text-lg mb-2">Hours</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><span className="font-medium">Mon-Thu:</span> 10AM-10PM</p>
                  <p><span className="font-medium">Fri-Sat:</span> 10AM-11PM</p>
                  <p><span className="font-medium">Sunday:</span> 11AM-9PM</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-8 h-8 bg-red-600 rounded mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">RT</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Follow Us</h3>
                <p className="text-gray-600 text-sm">
                  Stay updated on specials<br />
                  and events through<br />
                  social media
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Map Placeholder */}
        <section>
          <Card className="overflow-hidden">
            <div className="bg-gray-100 h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-gray-500">Interactive Map</p>
                <p className="text-sm text-gray-400">19 Broadway Street, Redvers, SK</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}