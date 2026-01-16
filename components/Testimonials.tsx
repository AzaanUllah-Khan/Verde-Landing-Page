import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    { name: "Sarah J.", text: "The packaging was incredible. Not a single leaf damaged during shipping!", role: "Plant Mom" },
    { name: "Michael T.", text: "Verde's care guides have saved my plants. Finally, I have a green thumb.", role: "Architect" },
    { name: "Elena R.", text: "Beautiful pots and healthy plants. My living room feels so much more alive.", role: "Designer" },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center text-earth-900 mb-16">Community Love</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bento-card p-8 flex flex-col justify-between hover:border-verde-100 transition-colors">
              <div>
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-earth-800 italic mb-6">"{review.text}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-verde-100 rounded-full flex items-center justify-center text-verde-800 font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <h5 className="font-semibold text-earth-900 text-sm">{review.name}</h5>
                  <p className="text-xs text-earth-600">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
