import React from 'react';
import { Droplets, Sun, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 relative group">
             <img 
                src="https://i.pinimg.com/1200x/82/21/11/8221116d584044150546ff14ca9db251.jpg" 
                alt="Interior with plants" 
                className="bento-card rounded-2xl relative w-full h-[350px] object-cover object-left transition-transform"
             />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-earth-900 mb-6">Not just plants, <br/>but a lifestyle.</h2>
            <p className="text-earth-800 mb-6 leading-relaxed opacity-80">
              At Verde, we believe that nature belongs in every home. Our mission is to reconnect people with the natural world through beautiful, sustainably grown indoor plants.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-verde-100 rounded-lg text-verde-800"><Droplets size={20}/></div>
                <div>
                  <h4 className="font-semibold text-earth-900">Easy Care</h4>
                  <p className="text-xs text-earth-800 opacity-70">Curated for resilience</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-verde-100 rounded-lg text-verde-800"><Sun size={20}/></div>
                <div>
                  <h4 className="font-semibold text-earth-900">Light Guide</h4>
                  <p className="text-xs text-earth-800 opacity-70">Right plant, right spot</p>
                </div>
              </div>
            </div>
            <a href="#shop" className="text-verde-800 font-semibold hover:underline flex items-center gap-2">
              Read our story <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
