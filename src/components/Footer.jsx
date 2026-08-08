import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Headphones, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f12] text-zinc-400 pt-20 pb-12 border-t border-[#222228]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-[#222228]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#18181d] border border-[#282832] flex items-center justify-center text-[#c5a059]">
              <Truck size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-0.5">Pan-India Delivery</h4>
              <p className="text-xs text-zinc-500">Secure shipping across all states</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#18181d] border border-[#282832] flex items-center justify-center text-[#c5a059]">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-0.5">100% trusted</h4>
              <p className="text-xs text-zinc-500">Master artisan verified quality</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#18181d] border border-[#282832] flex items-center justify-center text-[#c5a059]">
              <Award size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-0.5">INR Currency (₹)</h4>
              <p className="text-xs text-zinc-500">Transparent local pricing</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#18181d] border border-[#282832] flex items-center justify-center text-[#c5a059]">
              <Headphones size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-0.5">24/7 Support</h4>
              <p className="text-xs text-zinc-500">Dedicated assistance anytime</p>
            </div>
          </div>
        </div>

        {/* Main Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 border-b border-[#222228]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#8c6b2b] flex items-center justify-center text-[#121214] font-black">
                LS
              </div>
              <span className="text-lg font-bold text-white tracking-wider">LOKII STORE</span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Exquisite  tech and lifestyle essentials designed for those who appreciate uncompromising craftsmanship.
            </p>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-widest mb-6 font-mono">Navigation</h5>
            <ul className="flex flex-col gap-3 text-xs">
              <li><Link to="/" className="hover:text-[#c5a059] transition">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#c5a059] transition">Shop Collection</Link></li>
              <li><Link to="/about" className="hover:text-[#c5a059] transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#c5a059] transition">Contact Support</Link></li>
              <li><Link to="/admin" className="hover:text-[#c5a059] transition font-mono">🔐 Admin Orders</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-widest mb-6 font-mono">Legal & Policies</h5>
            <ul className="flex flex-col gap-3 text-xs">
              <li><Link to="/privacy-policy" className="hover:text-[#c5a059] transition">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-[#c5a059] transition">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-widest mb-6 font-mono">Region & Currency</h5>
            <div className="bg-[#161619] border border-[#26262c] p-4 rounded-xl">
              <p className="text-[11px] text-zinc-400 mb-1">Active Currency Code</p>
              <p className="text-base font-bold text-[#c5a059] flex items-center gap-2">
                <span>🇮🇳</span> INR (₹) Indian Rupee
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Lokii Store. All rights reserved. Made By Lokesh Patil.</p>
          <p className="font-mono text-[11px] text-[#c5a059]">Store Edition 2026</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
