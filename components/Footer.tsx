import React from 'react';
import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-earth-900 text-earth-100 pt-20 pb-10 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-serif font-bold text-white flex items-center gap-2 mb-6">
              <Leaf className="w-6 h-6" />
              Verde.
            </div>
            <p className="text-earth-200 text-sm opacity-70 leading-relaxed">
              Bringing life to modern spaces through sustainably grown indoor plants and expert care guides.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-earth-200 opacity-80">
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Friendly</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-earth-200 opacity-80">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Stay in the loop</h4>
            <div className="flex flex-col gap-4">
              <input type="email" placeholder="Your email" className="px-4 py-2 rounded-lg bg-earth-800 border border-earth-700 text-white focus:outline-none focus:border-verde-500" />
              <button className="bg-verde-800 text-white px-4 py-2 rounded-lg hover:bg-verde-700 transition-colors">Subscribe</button>
            </div>
            <div className="flex gap-4 mt-6">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-verde-400" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-verde-400" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-verde-400" />
            </div>
          </div>
        </div>

        <div className="border-t border-earth-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-earth-200 opacity-60">
          <p>&copy; 2024 Verde Plants. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
