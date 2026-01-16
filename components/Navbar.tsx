import React, { useState, useEffect } from 'react';
import { Leaf, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = ({ cartCount, onCartClick }: { cartCount: number, onCartClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-500 ${scrolled ? 'pt-4' : 'pt-0'}`}>
      <nav 
        className={`
          transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          flex items-center justify-between
          ${scrolled 
            ? 'w-[90%] md:w-auto min-w-[300px] md:min-w-[600px] bg-white/90 backdrop-blur-xl rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-6 py-3 border border-verde-100/50' 
            : 'w-full px-6 py-6 bg-transparent'
          }
        `}
      >
        <div className="text-2xl font-serif font-bold text-verde-800 flex items-center gap-2">
          <Leaf className={`transition-all duration-300 ${scrolled ? 'w-5 h-5' : 'w-6 h-6'}`} />
          <span className={`transition-all duration-300 ${scrolled ? 'text-lg' : 'text-2xl'}`}>Verde.</span>
        </div>
        
        <div className={`hidden md:flex items-center space-x-8 text-earth-800 font-medium ${scrolled ? 'text-sm' : ''}`}>
          <a href="#hero" className="hover:text-verde-800 transition-colors">Home</a>
          <a href="#about" className="hover:text-verde-800 transition-colors">About</a>
          <a href="#shop" className="hover:text-verde-800 transition-colors">Shop</a>
          <a href="#contact" className="hover:text-verde-800 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={onCartClick}
            className="p-2 hover:bg-earth-100/50 rounded-full transition-colors relative"
          >
             <ShoppingBag className={`text-verde-800 transition-all duration-300 ${scrolled ? 'w-4 h-4' : 'w-5 h-5'}`} />
             {cartCount > 0 && (
               <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                 {cartCount}
               </span>
             )}
          </button>
          <button className="md:hidden p-2 text-verde-800" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={scrolled ? 18 : 24} /> : <Menu size={scrolled ? 18 : 24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full mt-4 left-4 right-4 bg-white rounded-2xl shadow-xl p-6 flex flex-col space-y-4 animate-fade-in-up border border-earth-100 origin-top">
          <a href="#hero" className="text-earth-800 font-medium p-2 hover:bg-verde-50 rounded-lg" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="text-earth-800 font-medium p-2 hover:bg-verde-50 rounded-lg" onClick={() => setIsOpen(false)}>About</a>
          <a href="#shop" className="text-earth-800 font-medium p-2 hover:bg-verde-50 rounded-lg" onClick={() => setIsOpen(false)}>Shop</a>
          <a href="#contact" className="text-earth-800 font-medium p-2 hover:bg-verde-50 rounded-lg" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
