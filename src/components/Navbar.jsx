import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Shield, Compass } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 lokii-glass">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Sidebar / Store Logo Badge */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-zinc-400 hover:text-white p-2 rounded-lg transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#8c6b2b] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-[#121214] font-black text-xl tracking-tighter">Lokii</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-wider text-white flex items-center gap-1.5">
                LOKII <span className="lokii-gold-text font-serif italic text-lg font-normal">Store</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-mono -mt-1 flex items-center gap-1">
                <Shield size={10} className="text-[#c5a059]" /> 100% trusted 
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-zinc-300 hover:text-[#c5a059] transition">Home</Link>
          <Link to="/shop" className="text-sm font-medium text-zinc-300 hover:text-[#c5a059] transition">Shop</Link>
          <Link to="/about" className="text-sm font-medium text-zinc-300 hover:text-[#c5a059] transition">About Us</Link>
          <Link to="/contact" className="text-sm font-medium text-zinc-300 hover:text-[#c5a059] transition">Contact</Link>
          <Link to="/admin" className="text-xs font-mono bg-[#1c1c22] text-[#c5a059] border border-[#2e2e38] px-3 py-1.5 rounded-lg hover:border-[#c5a059] transition">
            🔐 Admin Orders
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link 
            to="/cart" 
            className="relative flex items-center gap-2 bg-[#1c1c22] hover:bg-[#25252d] border border-[#2e2e38] px-4 py-2.5 rounded-xl transition group"
          >
            <ShoppingBag size={18} className="text-[#c5a059] group-hover:scale-110 transition" />
            <span className="text-xs font-semibold text-zinc-200">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#c5a059] text-[#121214] font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            )}
          </Link>

          <Link 
            to="/login"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider lokii-gold-btn shadow-md"
          >
            Sign In
          </Link>
        </div>

      </div>

      {/* Mobile Sidebar Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#141417] border-b border-[#26262c] shadow-2xl py-6 px-8 flex flex-col gap-5 animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-3 pb-4 border-b border-[#26262c]">
            <Compass size={18} className="text-[#c5a059]" />
            <span className="text-xs uppercase font-mono text-zinc-400">Lokii Store Navigation Sidebar</span>
          </div>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-200 hover:text-[#c5a059]">Home</Link>
          <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-200 hover:text-[#c5a059]">Shop</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-200 hover:text-[#c5a059]">About Us</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-200 hover:text-[#c5a059]">Contact</Link>
          <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-[#c5a059]">🔐 Admin Orders</Link>
          <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full py-3 rounded-xl lokii-gold-btn text-center text-sm uppercase tracking-wider mt-2">
            Sign In
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
