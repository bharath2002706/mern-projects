import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h2 className="text-xl font-bold mb-4">MangoMart</h2>
            <p className="text-gray-300 mb-4">
              Bringing the finest mango varieties directly from farms to your doorstep. 
              We ensure quality, freshness, and authenticity in every fruit.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-400 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">All Mangoes</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Seasonal Varieties</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Deals & Offers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">My Account</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Track Order</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Return Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">FAQs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 text-orange-400 shrink-0 mt-1" />
                <span className="text-gray-300">123 Orchard Road, Mango Valley, Fruit City, 12345</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 text-orange-400" />
                <span className="text-gray-300">+1 (234) 567-8901</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 text-orange-400" />
                <span className="text-gray-300">support@mangomart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400">
          <p>© {new Date().getFullYear()} MangoMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;