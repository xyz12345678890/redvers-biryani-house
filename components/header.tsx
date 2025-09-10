'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ShoppingCart, Phone, MapPin, Clock } from 'lucide-react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartItems } = useStore();
  const cartItemCount = cartItems.reduce((total, item) => total + item.qty, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Specials', href: '/specials' },
    { name: 'About', href: '/about' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-golden/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <img 
              src="/biryani house logo copy.jpg" 
              alt="Redvers Biryani House Logo" 
              className="w-20 h-20 object-contain group-hover:scale-110 transition-all duration-500 drop-shadow-2xl group-hover:drop-shadow-3xl filter group-hover:brightness-110"
            />
            <div className="hidden sm:block">
              <div className="text-3xl font-serif font-bold text-gray-900 group-hover:text-red-800 transition-all duration-300 drop-shadow-lg">
                Redvers Biryani House
              </div>
              <div className="text-sm text-gray-500 tracking-wider uppercase font-medium">
                Authentic Indian Cuisine
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-gray-700 hover:text-golden px-4 py-2 font-medium transition-all duration-300 group"
              >
                {item.name}
                <span className="absolute inset-x-0 bottom-0 h-0.5 golden-gradient transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full"></span>
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            {/* Contact Info - Hidden on mobile */}
            <div className="hidden xl:flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-golden" />
                <a href="tel:+13064080130" className="hover:text-golden transition-colors duration-300">
                  (306) 408-0130
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-golden" />
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Open until 10 PM
                </span>
              </div>
            </div>

            {/* Cart Button */}
            <Link href="/order">
              <Button className="btn-premium relative">
                <ShoppingCart size={18} className="mr-2" />
                <span className="hidden sm:inline">Cart</span>
                {cartItemCount > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[20px] h-5 flex items-center justify-center text-xs border-2 border-white shadow-lg"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Reserve Button */}
            <Link href="/reserve" className="hidden sm:block">
              <Button className="btn-outline-premium">
                Reserve Table
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden p-2">
                  <Menu size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[350px] bg-white/95 backdrop-blur-xl">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div className="flex items-center space-x-3 mb-8 pt-4">
                    <img 
                      src="/biryani house logo copy.jpg" 
                      alt="Redvers Biryani House Logo" 
                      className="w-16 h-16 object-contain drop-shadow-xl"
                    />
                    <div>
                      <div className="text-xl font-serif font-bold text-gray-900">
                        Redvers Biryani House
                      </div>
                      <div className="text-sm text-gray-500 tracking-wider uppercase">
                        Authentic Indian Cuisine
                      </div>
                    </div>
                  </div>

                  {/* Navigation */}
                  <nav className="flex flex-col space-y-6 mb-8">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xl font-medium text-gray-700 hover:text-golden py-3 transition-colors duration-300 border-b border-gray-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>

                  {/* Mobile Reserve Button */}
                  <Link href="/reserve" className="mb-8">
                    <Button className="btn-outline-premium w-full" onClick={() => setIsMobileMenuOpen(false)}>
                      Reserve Table
                    </Button>
                  </Link>

                  {/* Contact Info */}
                  <div className="mt-auto space-y-4 pt-8 border-t border-gray-200">
                    <div className="flex items-center space-x-3 text-gray-600">
                      <Phone size={18} className="text-golden" />
                      <a href="tel:+13064080130" className="hover:text-golden transition-colors">
                        (306) 408-0130
                      </a>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-600">
                      <MapPin size={18} className="text-golden" />
                      <span>19 Broadway Street, Redvers, SK</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-600">
                      <Clock size={18} className="text-golden" />
                      <span>Open until 10:00 PM</span>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}