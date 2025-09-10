import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  const hours = [
    { day: 'Monday - Thursday', hours: '10:00 AM - 10:00 PM' },
    { day: 'Friday - Saturday', hours: '10:00 AM - 11:00 PM' },
    { day: 'Sunday', hours: '11:00 AM - 9:00 PM' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/biryani house logo copy.jpg" 
                alt="Redvers Biryani House Logo" 
                className="w-16 h-16 object-contain drop-shadow-2xl"
              />
              <div>
                <h3 className="text-3xl font-display font-bold text-yellow-400 drop-shadow-lg">
                  Redvers Biryani House
                </h3>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Where authentic Indian flavors meet Canadian hospitality. Serving traditional biryani and Indian cuisine with pride since day one.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-semibold text-orange-400 mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Phone size={18} className="text-orange-400" />
                <a href="tel:+13064080130" className="hover:text-orange-400 transition-colors">
                  (306) 408-0130
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} className="text-orange-400" />
                <span>19 Broadway Street, Redvers, SK S0C 2H0</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} className="text-orange-400" />
                <a href="mailto:info@redverstapngrill.ca" className="hover:text-orange-400 transition-colors">
                  info@redversbiryanihouse.ca
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-display font-semibold text-orange-400 mb-6">Hours</h4>
            <div className="space-y-3">
              {hours.map((schedule) => (
                <div key={schedule.day}>
                  <div className="font-medium text-white">{schedule.day}</div>
                  <div className="text-gray-300 text-sm">{schedule.hours}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold text-orange-400 mb-6">Quick Links</h4>
            <div className="space-y-3">
              <a href="/menu" className="block text-gray-300 hover:text-orange-400 transition-colors">Our Menu</a>
              <a href="/specials" className="block text-gray-300 hover:text-orange-400 transition-colors">Daily Specials</a>
              <a href="/reserve" className="block text-gray-300 hover:text-orange-400 transition-colors">Reservations</a>
              <a href="/order" className="block text-gray-300 hover:text-orange-400 transition-colors">Order Online</a>
              <a href="/about" className="block text-gray-300 hover:text-orange-400 transition-colors">About Us</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Redvers Tap 'n Grill. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500"></div>
    </footer>
  );
}