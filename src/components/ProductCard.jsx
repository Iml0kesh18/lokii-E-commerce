import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product, isNew }) => {
  const { addToCart } = useCart();

  const rawPrice = product.price || 4999;
  const inrPrice = typeof rawPrice === 'number' && rawPrice < 1000 ? rawPrice * 900 : rawPrice;
  const formattedPrice = inrPrice.toLocaleString('en-IN');

  const handleAddToCart = () => {
    addToCart({ ...product, price: inrPrice });
    toast.success(`${product.name || product.title} added to your cart`, {
      style: {
        borderRadius: '12px',
        background: '#161619',
        color: '#f4f4f6',
        border: '1px solid #2a2a30',
        fontSize: '13px',
      },
      iconTheme: {
        primary: '#c5a059',
        secondary: '#121214',
      },
    });
  };

  return (
    <div className="lokii-card flex flex-col h-full overflow-hidden group">
      <div className="relative aspect-square bg-[#111114] p-8 flex items-center justify-center overflow-hidden border-b border-[#222228]">
        <img
          src={product.image || product.thumbnail}
          alt={product.name || product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        {isNew && (
          <span className="absolute top-4 right-4 bg-[#c5a059] text-[#121214] text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider shadow">
            Atelier New
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-3">
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-mono text-[#c5a059] uppercase tracking-widest block mb-1">
              {product.color || product.category || 'Human Crafted'}
            </span>
            <h3 className="text-base font-bold text-white truncate">
              {product.name || product.title}
            </h3>
          </div>
          <span className="text-lg font-black text-[#c5a059] whitespace-nowrap">
            ₹{formattedPrice}
          </span>
        </div>

        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-6 flex-grow">
          {product.description}
        </p>

        <button
          onClick={handleAddToCart}
          className="w-full py-3.5 rounded-xl lokii-gold-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
        >
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
