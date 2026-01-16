import React from 'react';
import { X, ShoppingBag, Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemove, 
  onUpdateQuantity 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  onRemove: (name: string) => void; 
  onUpdateQuantity: (name: string, delta: number) => void;
}) => {
  const subtotal = items.reduce((acc, item) => {
    const price = parseFloat(item.price.replace('$', ''));
    return acc + (price * item.quantity);
  }, 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-earth-100 flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-earth-900">Your Cart ({items.reduce((a,c) => a + c.quantity, 0)})</h2>
          <button onClick={onClose} className="p-2 hover:bg-earth-50 rounded-full text-earth-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <ShoppingBag size={48} />
              <p className="text-lg font-medium">Your cart is empty</p>
              <button onClick={onClose} className="text-verde-800 underline">Start shopping</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.name} className="flex gap-4 animate-fade-in-up">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-earth-50 flex-shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-earth-900">{item.name}</h3>
                    <button onClick={() => onRemove(item.name)} className="text-earth-400 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="text-verde-800 font-medium">{item.price}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-earth-200 rounded-full">
                      <button 
                        onClick={() => onUpdateQuantity(item.name, -1)}
                        className="p-1 hover:bg-earth-50 rounded-l-full px-2"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button 
                         onClick={() => onUpdateQuantity(item.name, 1)}
                         className="p-1 hover:bg-earth-50 rounded-r-full px-2"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-earth-100 bg-earth-50/30">
            <div className="flex justify-between items-center mb-4">
              <span className="text-earth-600">Subtotal</span>
              <span className="text-xl font-bold text-earth-900">${subtotal.toFixed(2)}</span>
            </div>
            <button className="w-full bg-verde-800 text-white py-4 rounded-xl font-semibold hover:bg-verde-900 transition-colors shadow-lg shadow-verde-800/20 flex items-center justify-center gap-2">
              Checkout <ArrowRight size={18} />
            </button>
            <p className="text-center text-xs text-earth-500 mt-4">Free shipping calculated at checkout.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
