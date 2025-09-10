'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { loadSeedData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Phone, Star, Utensils, Calendar, ShoppingCart, Award, Heart, Users, ChefHat, Sparkles, Flame, Crown, Zap } from 'lucide-react';

export default function HomePage() {
  const { setMenuItems, setCategories, setSpecials, menuItems, specials } = useStore();

  useEffect(() => {
    const data = loadSeedData();
    setMenuItems(data.menuItems);
    setCategories(data.categories);
    setSpecials(data.specials);
  }, [setMenuItems, setCategories, setSpecials]);

  const featuredItems = menuItems.slice(0, 3);
  const todaysSpecials = specials.slice(0, 2);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-bg text-white overflow-hidden">
        {/* Floating Spice Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full opacity-20 spice-float"></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-gradient-to-br from-orange-800 to-amber-700 rounded-full opacity-15 spice-float"></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-gradient-to-br from-amber-700 to-orange-800 rounded-full opacity-12 spice-float"></div>
        <div className="absolute top-60 left-1/2 w-8 h-8 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full opacity-18 spice-float"></div>

        <div className="hero-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center min-h-screen flex items-center">
          <div className="w-full space-y-12 fade-in-up">
            {/* Decorative Top Element */}
            <div className="flex items-center justify-center space-x-6 mb-8">
              <div className="w-20 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
              <div className="flex items-center space-x-2">
                <Crown className="text-amber-400" size={24} />
                <p className="text-amber-400 font-bold tracking-[0.3em] uppercase text-sm">
                  Authentic Indian Cuisine
                </p>
                <Crown className="text-amber-400" size={24} />
              </div>
              <div className="w-20 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
            </div>

            {/* Main Title */}
            <h1 className="hero-title font-serif font-black text-yellow-400 leading-none drop-shadow-2xl">
              Redvers Biryani House
            </h1>

            {/* Tagline */}
            <div className="space-y-4">
              <p className="text-3xl md:text-4xl font-light text-yellow-100 max-w-4xl mx-auto leading-relaxed">
                Where <span className="text-yellow-400 font-bold">Authentic Biryani Traditions</span> 
                <br />Meet <span className="text-yellow-400 font-bold">Canadian Hospitality</span>
              </p>
              
              <div className="flex items-center justify-center space-x-4 text-yellow-200">
                <span className="text-red-400 text-2xl">🍁</span>
                <span className="text-lg">Aromatic • Authentic • Amazing</span>
                <span className="text-red-400 text-2xl">🍷</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xl text-yellow-100 max-w-3xl mx-auto leading-relaxed opacity-90">
              Experience the royal flavors of authentic biryani and traditional Indian cuisine right here in Saskatchewan. 
              From fragrant basmati rice to perfectly spiced curries, every dish tells a story of heritage and flavor.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-8 pt-8">
              <Link href="/menu">
                <Button className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-900 hover:to-red-800 text-yellow-400 border-2 border-yellow-600 text-xl px-10 py-6 shadow-2xl font-bold">
                  <ChefHat className="mr-3" size={24} />
                  Explore Our Biryani
                </Button>
              </Link>
              <Link href="/reserve">
                <Button className="bg-transparent border-3 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-red-900 text-xl px-10 py-6 font-bold">
                  <Calendar className="mr-3" size={24} />
                  Reserve Your Table
                </Button>
              </Link>
            </div>

            {/* Awards/Recognition */}
            <div className="flex items-center justify-center space-x-12 pt-16 opacity-80">
              <div className="flex items-center space-x-3">
                <img 
                  src="/biryani house logo copy.jpg" 
                  alt="Royal Biryani" 
                  className="w-16 h-16 object-contain drop-shadow-xl"
                />
                <div className="text-left">
                  <div className="text-yellow-400 font-bold">Royal Biryani</div>
                  <div className="text-yellow-200 text-sm">Traditional Recipe</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <img 
                  src="/biryani house logo copy.jpg" 
                  alt="Canadian Pride" 
                  className="w-16 h-16 object-contain drop-shadow-xl"
                />
                <div className="text-left">
                  <div className="text-yellow-400 font-bold">Canadian Pride</div>
                  <div className="text-yellow-200 text-sm">Local Favorite</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <img 
                  src="/biryani house logo copy.jpg" 
                  alt="Fine Dining" 
                  className="w-16 h-16 object-contain drop-shadow-xl"
                />
                <div className="text-left">
                  <div className="text-yellow-400 font-bold">Fine Dining</div>
                  <div className="text-yellow-200 text-sm">Premium Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm tracking-wider uppercase">Discover More</span>
            <div className="scroll-arrow"></div>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-24 pattern-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="spice-card text-center scale-in">
              <CardContent className="p-12">
                <div className="w-24 h-24 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                  <Clock className="text-white" size={36} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-6 text-gray-900">Hours Today</h3>
                <div className="space-y-3">
                  <p className="text-gray-600 text-lg">Monday - Thursday</p>
                  <p className="text-spice-gradient font-bold text-2xl">10:00 AM - 10:00 PM</p>
                  <div className="mt-6 pt-6 border-t border-amber-100">
                    <Badge className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-4 py-2">
                      <Zap className="mr-2" size={16} />
                      Extended Weekend Hours
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="spice-card text-center scale-in delay-200">
              <CardContent className="p-12">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-700 to-amber-700 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                  <Phone className="text-white" size={36} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-6 text-gray-900">Call Us</h3>
                <a href="tel:+13064080130" className="block">
                  <p className="text-spice-gradient hover:text-amber-700 text-3xl font-bold transition-colors duration-300 mb-4">
                    (306) 408-0130
                  </p>
                </a>
                <div className="mt-6 pt-6 border-t border-amber-100">
                  <Badge className="bg-gradient-to-r from-orange-700 to-amber-700 text-white px-4 py-2">
                    <Heart className="mr-2" size={16} />
                    Reservations & Takeout
                  </Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="spice-card text-center scale-in delay-400">
              <CardContent className="p-12">
                <div className="w-24 h-24 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                  <MapPin className="text-white" size={36} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-6 text-gray-900">Visit Us</h3>
                <div className="space-y-2">
                  <p className="text-gray-700 text-lg font-medium">19 Broadway Street</p>
                  <p className="text-gray-700 text-lg font-medium">Redvers, Saskatchewan</p>
                  <p className="text-spice-gradient font-bold text-xl">S0C 2H0</p>
                </div>
                <div className="mt-6 pt-6 border-t border-amber-100">
                  <Badge className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-4 py-2">
                    <Users className="mr-2" size={16} />
                    Free Parking Available
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Today's Specials */}
      {todaysSpecials.length > 0 && (
        <section className="py-32 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-20">
              <div className="flex items-center justify-center space-x-6 mb-8">
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
                <div className="flex items-center space-x-3">
                  <Sparkles className="text-amber-600" size={28} />
                  <Flame className="text-orange-700" size={32} />
                  <Sparkles className="text-amber-600" size={28} />
                </div>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
              </div>
              <h2 className="text-6xl md:text-7xl font-serif font-black text-gray-900 mb-8">
                Today's <span className="text-spice-gradient">Sizzling Specials</span>
              </h2>
              <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Discover our chef's handpicked seasonal delights, bursting with authentic Indian flavors 
                and prepared with the finest spices from across the subcontinent
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {todaysSpecials.map((special, index) => (
                <Card key={special.id} className="spice-card overflow-hidden fade-in-up" style={{ animationDelay: `${index * 0.3}s` }}>
                  <CardContent className="p-0">
                    <div className="relative h-80 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                          <Star className="text-white" size={32} />
                        </div>
                        <Badge className="bg-gradient-to-r from-orange-700 to-amber-700 text-white px-8 py-3 text-lg font-bold shadow-2xl">
                          🔥 LIMITED TIME OFFER 🔥
                        </Badge>
                      </div>
                    </div>
                    <div className="p-10">
                      <h3 className="text-4xl font-serif font-bold mb-6 text-gray-900">{special.title}</h3>
                      <p className="text-gray-600 mb-10 text-xl leading-relaxed">{special.desc}</p>
                      <Link href="/specials">
                        <Button className="btn-spice text-lg">
                          <Utensils className="mr-3" size={20} />
                          Discover All Specials
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Dishes */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center space-x-6 mb-8">
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
              <div className="flex items-center space-x-3">
                <ChefHat className="text-amber-600" size={28} />
                <Crown className="text-amber-500" size={32} />
                <ChefHat className="text-amber-600" size={28} />
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
            </div>
            <h2 className="text-6xl md:text-7xl font-serif font-black text-gray-900 mb-8">
              Signature <span className="text-spice-gradient">Masterpieces</span>
            </h2>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Taste the authentic flavors that have made us Saskatchewan's premier destination 
              for Indian cuisine, crafted with passion and served with pride
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredItems.map((item, index) => (
              <Card key={item.id} className="spice-card group overflow-hidden fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="relative h-80 overflow-hidden food-overlay">
                  <img
                    src={item.img || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute top-6 right-6">
                    <Badge className="bg-gradient-to-r from-amber-600 to-orange-700 text-white font-bold px-6 py-3 text-lg shadow-2xl">
                      ${item.price.toFixed(2)}
                    </Badge>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center space-x-2 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className="text-amber-400 fill-current" />
                      ))}
                      <span className="text-white text-lg ml-3 font-bold">Chef's Special</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-10">
                  <h3 className="text-3xl font-serif font-bold mb-4 text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 text-lg">{item.desc}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      {item.isVegan && (
                        <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1">
                          <Sparkles className="mr-1" size={14} />
                          Vegan
                        </Badge>
                      )}
                      {item.isVeg && !item.isVegan && (
                        <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1">
                          <Sparkles className="mr-1" size={14} />
                          Vegetarian
                        </Badge>
                      )}
                      {item.spicyLevel && item.spicyLevel > 0 && (
                        <Badge className="bg-red-100 text-red-700 border-red-200 px-3 py-1">
                          {[...Array(item.spicyLevel)].map((_, i) => (
                            <Flame key={i} size={12} className="inline" />
                          ))}
                        </Badge>
                      )}
                    </div>
                    <Link href="/menu">
                      <Button className="btn-spice">
                        <ShoppingCart className="mr-2" size={18} />
                        Order Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-amber-900 to-orange-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-600/30 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center space-x-6 mb-8">
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
              <Heart className="text-amber-400" size={32} />
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
            </div>
            <h2 className="text-6xl md:text-7xl font-serif font-black text-white mb-8">
              Our <span className="text-shimmer">Sacred Promise</span>
            </h2>
            <p className="text-2xl text-amber-100 max-w-4xl mx-auto leading-relaxed">
              The values that guide every dish we create and every guest we serve
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-center group hover:bg-white/20 transition-all duration-500">
              <CardContent className="p-12">
                <div className="w-28 h-28 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <Award className="text-white" size={40} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-8 text-white">Authentic Excellence</h3>
                <p className="text-amber-100 leading-relaxed text-lg">
                  We honor traditional Indian recipes passed down through generations, 
                  using only the finest spices and time-tested cooking methods to deliver authentic flavors.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-center group hover:bg-white/20 transition-all duration-500">
              <CardContent className="p-12">
                <div className="w-28 h-28 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <Flame className="text-white" size={40} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-8 text-white">Fiery Passion</h3>
                <p className="text-amber-100 leading-relaxed text-lg">
                  Every dish is prepared with the burning passion of our master chefs, 
                  who bring decades of experience and love for Indian cuisine to your table.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-center group hover:bg-white/20 transition-all duration-500">
              <CardContent className="p-12">
                <div className="w-28 h-28 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <Users className="text-white" size={40} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-8 text-white">Family Heritage</h3>
                <p className="text-amber-100 leading-relaxed text-lg">
                  We treat every guest as family, creating a warm atmosphere where 
                  the rich traditions of Indian hospitality meet Canadian friendliness.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber-700 via-orange-700 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-5xl md:text-6xl font-serif font-black text-white mb-8">
            Ready for a Spice Adventure?
          </h2>
          <p className="text-2xl text-white/90 mb-12 leading-relaxed">
            Embark on a culinary journey through India's most beloved flavors, 
            right here in the heart of Saskatchewan.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <Link href="/reserve">
              <Button className="bg-white text-gray-900 hover:bg-amber-100 font-bold px-12 py-6 rounded-full text-xl shadow-2xl hover:shadow-3xl transition-all duration-300">
                <Calendar className="mr-3" size={24} />
                Reserve Your Experience
              </Button>
            </Link>
            <Link href="/menu">
              <Button className="bg-transparent border-3 border-white text-white hover:bg-white hover:text-gray-900 font-bold px-12 py-6 rounded-full text-xl transition-all duration-300">
                <Utensils className="mr-3" size={24} />
                Explore Our Flavors
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}