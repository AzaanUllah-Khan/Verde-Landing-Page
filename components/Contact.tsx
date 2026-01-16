import React from 'react';
import { Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-verde-50">
      <div className="container mx-auto max-w-4xl">
        <div className="bento-card p-8 md:p-12 flex flex-col md:flex-row gap-12 bg-white">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-serif font-bold text-earth-900 mb-4">Plant Advice?</h2>
            <p className="text-earth-800 mb-6 opacity-80">Our team of botanists is here to help. Send us a picture of your space or your sick plant, and we'll guide you.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-earth-800">
                <Mail size={20} className="text-verde-800"/>
                <span>hello@verdeplants.com</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-2 rounded-lg border border-earth-200 focus:outline-none focus:border-verde-800 transition-colors bg-earth-50" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 rounded-lg border border-earth-200 focus:outline-none focus:border-verde-800 transition-colors bg-earth-50" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-1">Message</label>
                <textarea className="w-full px-4 py-2 rounded-lg border border-earth-200 focus:outline-none focus:border-verde-800 transition-colors bg-earth-50 h-32 resize-none" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-verde-800 text-white font-medium py-3 rounded-lg hover:bg-verde-900 transition-colors shadow-lg shadow-verde-800/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
