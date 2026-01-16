import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [active, setActive] = useState<number | null>(0);
  const faqs = [
    { q: "How are the plants shipped?", a: "We use custom-engineered cardboard packaging that keeps the pot secure and the foliage protected. We guarantee healthy arrival." },
    { q: "What if my plant dies?", a: "We offer a 30-day happiness guarantee. If your plant arrives damaged or struggles within the first month, we'll replace it for free." },
    { q: "Do you ship internationally?", a: "Currently, we only ship within the contiguous United States to ensure plant health and comply with agricultural regulations." },
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-serif font-bold text-center text-earth-900 mb-12">Common Questions</h2>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div key={idx} className="bento-card px-6 py-4 cursor-pointer hover:border-verde-200" onClick={() => setActive(active === idx ? null : idx)}>
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-earth-900">{item.q}</h3>
                <ChevronDown className={`transform transition-transform duration-300 text-verde-800 ${active === idx ? 'rotate-180' : ''}`} />
              </div>
              <div className={`overflow-hidden transition-all duration-300 ${active === idx ? 'max-h-40 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-earth-800 opacity-80 text-sm leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
