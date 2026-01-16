import React from 'react';
import { ArrowRight, Leaf, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 px-4 md:px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-2 gap-4 h-auto md:h-[600px]">
        
        {/* Main Hero Block */}
        <div className="bento-card col-span-1 md:col-span-2 md:row-span-2 p-8 md:p-12 flex flex-col justify-center relative overflow-hidden group">
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-verde-100 text-verde-800 rounded-full text-xs font-semibold tracking-wider mb-6">NEW COLLECTION 2024</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-earth-900 leading-tight mb-6">
              Bring the <br/> 
              <span className="text-verde-800 italic">forest</span> inside.
            </h1>
            <p className="text-earth-800 mb-8 max-w-md text-lg opacity-80">
              Discover our curated collection of low-maintenance, air-purifying plants designed to elevate your living space.
            </p>
            <button className="flex items-center gap-2 bg-verde-800 text-white px-6 py-3 rounded-full hover:bg-verde-900 transition-all transform hover:scale-105 shadow-lg shadow-verde-800/20">
              Shop Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-verde-50 rounded-full blur-3xl opacity-50 z-0"></div>
        </div>

        {/* Top Right Block - Feature */}
        <div className="bento-card col-span-1 md:col-span-2 p-8 flex items-center justify-between bg-verde-800 text-white overflow-hidden relative group">
          <div className="z-10 relative">
            <h3 className="text-2xl font-serif mb-2">Air Purifying</h3>
            <p className="opacity-90 text-sm max-w-[200px]">Plants that naturally filter toxins and improve your home's air quality.</p>
          </div>
          <Leaf className="w-24 h-24 text-white opacity-10 absolute -right-4 -bottom-4 rotate-12 group-hover:rotate-[20deg] transition-transform duration-700" />
          <div className="w-32 h-32 absolute top-1/2 -translate-y-1/2 right-8 rounded-full border border-white/10 group-hover:scale-110 transition-transform duration-700"></div>
        </div>

        {/* Bottom Left Small - Stat */}
        <div className="bento-card col-span-1 p-6 flex flex-col justify-center items-center text-center group">
          <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mb-4 text-verde-800 group-hover:scale-110 transition-transform">
            <Star className="w-6 h-6 fill-current" />
          </div>
          <h4 className="text-3xl font-bold text-earth-900">4.9/5</h4>
          <p className="text-sm text-earth-800 opacity-70">Customer Rating</p>
        </div>

        {/* Bottom Right - Best Seller */}
        <div className="bento-card col-span-1 p-0 relative overflow-hidden group cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=800&auto=format&fit=crop" 
            alt="Best Seller - Monstera" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
            <span className="text-white/80 text-xs font-semibold mb-1">BEST SELLER</span>
            <h4 className="text-white text-xl font-serif flex items-center gap-2">
              Monstera <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
            </h4>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
