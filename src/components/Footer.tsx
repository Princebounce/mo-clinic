import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">MO's Mobile Clinic</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Professional podiatry services delivered to your doorstep with compassionate care.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#services" className="hover:text-white text-lg">Services</a></li>
              <li><a href="#about" className="hover:text-white text-lg">About Us</a></li>
              <li><a href="#contact" className="hover:text-white text-lg">Contact</a></li>
              <li><a href="#testimonials" className="hover:text-white text-lg">Testimonials</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="text-gray-300 space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3" />
                <span className="text-lg">(555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3" />
                <span className="text-lg">info@mosmobileclinic.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3" />
                <span className="text-lg">Serving Greater Metro Area</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p className="text-lg">&copy; 2025 MO's Mobile Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;