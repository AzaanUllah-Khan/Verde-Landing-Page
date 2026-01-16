import React, { useState } from 'react';
import { ArrowRight, X, Plus } from 'lucide-react';
import { Category, Product } from '../types';

const Categories = ({ addToCart }: { addToCart: (product: Product) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const categories: Category[] = [
    { 
      name: 'Succulents', 
      img: 'https://i.pinimg.com/1200x/ea/f8/8d/eaf88ddd65df9484198ff6db55971418.jpg', 
      count: '12 Items',
      description: "Hardy, water-storing plants perfect for beginners and sunny spots.",
      products: [
        { name: "Echeveria Elegans", price: "$12", img: "https://i.pinimg.com/736x/c8/c0/ef/c8c0ef075def137ce769ac0c65b88dde.jpg" },
        { name: "Aloe Vera", price: "$18", img: "https://i.pinimg.com/736x/6a/f6/74/6af674383d2cbc45c986c3e234bf3413.jpg" },
        { name: "Jade Plant", price: "$24", img: "https://i.pinimg.com/736x/e1/97/53/e19753fac5ae91df140547f81deadf6f.jpg" }
      ]
    },
    { 
      name: 'Ferns', 
      img: 'https://i.pinimg.com/1200x/60/6b/d8/606bd868533e42806f243560a8bd0d0d.jpg', 
      count: '8 Items',
      description: "Lush, leafy greens that thrive in humid environments and indirect light.",
      products: [
        { name: "Boston Fern", price: "$28", img: "https://i.pinimg.com/1200x/19/7f/06/197f068b60d7bb0d373a13681379c89e.jpg" },
        { name: "Maidenhair Fern", price: "$32", img: "https://i.pinimg.com/1200x/51/c3/fa/51c3fa0a21544ba0891edfde14c014aa.jpg" },
        { name: "Bird's Nest Fern", price: "$25", img: "https://i.pinimg.com/736x/29/7b/96/297b96765bde32401c6b0407805ad797.jpg" }
      ]
    },
    { 
      name: 'Hanging', 
      img: 'https://i.pinimg.com/736x/5f/30/7c/5f307ca3ca406c2bbd43383751db83dd.jpg', 
      count: '15 Items',
      description: "Cascading beauties designed to add vertical interest to your home.",
      products: [
        { name: "Pothos", price: "$22", img: "https://i.pinimg.com/736x/f8/2d/62/f82d62ca636406cc7cbe204bef21a508.jpg" },
        { name: "String of Pearls", price: "$35", img: "https://i.pinimg.com/736x/f7/bf/18/f7bf18f4b132a4363dc0275d4f7f4b4e.jpg" },
        { name: "English Ivy", price: "$18", img: "https://i.pinimg.com/736x/d3/be/e4/d3bee48ac55fe18dc273997303a40aaa.jpg" }
      ]
    },
    { 
      name: 'Large Trees', 
      img: 'https://i.pinimg.com/736x/b7/5b/4b/b75b4b9223f48148906a164493e2ade4.jpg', 
      count: '6 Items',
      description: "Statement pieces that transform the feeling of an entire room.",
      products: [
        { name: "Fiddle Leaf Fig", price: "$120", img: "https://i.pinimg.com/1200x/40/52/11/405211cd5b68a986888d5573049bc005.jpg" },
        { name: "Rubber Plant", price: "$85", img: "https://i.pinimg.com/736x/57/d6/32/57d632b6c0373ba40bcd8f2062eccacb.jpg" },
        { name: "Olive Tree", price: "$150", img: "https://i.pinimg.com/1200x/d4/42/c4/d442c4e39ddaa5df464d1927d26a83c9.jpg" }
      ]
    },
  ];

  return (
    <section id="shop" className="py-20 px-6 bg-verde-50/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-earth-900 mb-4">Shop by Category</h2>
          <p className="text-earth-800 opacity-70 max-w-lg mx-auto">Find the perfect green companion for every corner of your home, from sunny windowsills to shady corners.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedCategory(cat)}
              className="bento-card p-4 group cursor-pointer h-80 relative flex flex-col justify-end overflow-hidden shadow-sm hover:shadow-xl hover:shadow-verde-900/10"
            >
               <img 
                src={cat.img} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90"></div>
               <div className="relative z-10 text-white p-2">
                 <h3 className="text-xl font-serif font-bold mb-1">{cat.name}</h3>
                 <div className="flex justify-between items-center">
                   <span className="text-sm opacity-90 group-hover:opacity-100 transition-opacity">{cat.count}</span>
                   <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-verde-500 group-hover:border-transparent transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                     <ArrowRight size={16} />
                   </div>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Modal/Drawer */}
      {selectedCategory && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 sm:p-6">
           <div 
             className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
             onClick={() => setSelectedCategory(null)}
           ></div>
           
           <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 animate-fade-in-up shadow-2xl flex flex-col sm:flex-row overflow-hidden">
             
             {/* Modal Header/Image Side */}
             <div className="relative w-full sm:w-1/3 h-48 sm:h-auto">
               <img 
                 src={selectedCategory.img} 
                 alt={selectedCategory.name} 
                 className="w-full h-full object-cover" 
               />
               <div className="absolute inset-0 bg-verde-900/30 mix-blend-multiply"></div>
               <button 
                 onClick={() => setSelectedCategory(null)}
                 className="absolute top-4 right-4 p-2 bg-black/20 text-white rounded-full backdrop-blur-md hover:bg-black/40 sm:hidden"
               >
                 <X size={20} />
               </button>
               <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-3xl font-serif font-bold mb-2">{selectedCategory.name}</h3>
                  <p className="text-sm opacity-90 leading-snug">{selectedCategory.description}</p>
               </div>
             </div>

             {/* Modal Content Side */}
             <div className="flex-1 p-6 sm:p-8 bg-white">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-lg font-semibold text-earth-900">Popular in {selectedCategory.name}</h4>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className="hidden sm:block p-2 hover:bg-earth-50 rounded-full transition-colors text-earth-500"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedCategory.products.map((product, i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="rounded-xl overflow-hidden mb-3 aspect-square relative bg-earth-50">
                        <img 
                          src={product.img} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-verde-800 hover:bg-verde-800 hover:text-white transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="font-medium text-earth-900 group-hover:text-verde-800 transition-colors">{product.name}</h5>
                          <p className="text-earth-500 text-sm">Low Maintenance</p>
                        </div>
                        <span className="font-semibold text-verde-800">{product.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-earth-100 flex justify-end">
                   <button className="text-verde-800 font-semibold hover:underline flex items-center gap-2">
                     View all {selectedCategory.name} <ArrowRight size={16} />
                   </button>
                </div>
             </div>

           </div>
        </div>
      )}
    </section>
  );
};

export default Categories;
