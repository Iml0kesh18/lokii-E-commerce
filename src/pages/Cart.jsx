import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus, ShieldCheck, User, Phone, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const shipping = 0;
  const gst = Math.round(subtotal * 0.18); 
  const total = subtotal + shipping + gst;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const newOrder = {
      id: 'LOKI-' + Math.floor(1000 + Math.random() * 9000),
      customer: customerName || '',
      email: customerEmail || '',
      phone: customerPhone || '',
      items: cartItems.map(item => ({ name: item.name || item.title, price: item.price, quantity: item.quantity })),
      total: total,
      timestamp: new Date().toLocaleString(),
      status: 'Confirmed & Paid (INR)'
    };

    // Save to localStorage so admin dashboard can track it live
    const existingOrders = JSON.parse(localStorage.getItem('lokii_merchant_orders') || '[]');
    localStorage.setItem('lokii_merchant_orders', JSON.stringify([newOrder, ...existingOrders]));

    toast.success(`Order #${newOrder.id} placed successfully! Check Admin Dashboard to see it live.`, {
      duration: 6000,
      style: {
        borderRadius: '12px',
        background: '#161619',
        color: '#f4f4f6',
        border: '1px solid #2a2a30',
        fontSize: '14px',
      },
      iconTheme: {
        primary: '#c5a059',
        secondary: '#121214',
      },
    });

    clearCart();
    navigate('/admin');
  };

  return (
    <div className='min-h-[85vh] bg-[#0c0c0e] py-16 px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex items-center justify-between mb-10 pb-6 border-b border-[#222228]'>
          <div className='flex items-center gap-4'>
            <h1 className='text-3xl md:text-4xl font-extrabold text-white tracking-tight'>Your Atelier Cart</h1>
            <span className='bg-[#1c1c22] border border-[#2e2e38] text-[#c5a059] px-3.5 py-1 rounded-full text-xs font-mono font-bold'>
              {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
            </span>
          </div>
          <Link to="/admin" className='text-xs font-mono text-[#c5a059] hover:underline flex items-center gap-1'>
            🔐 Open Merchant Order Dashboard &rarr;
          </Link>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>
          <div className='lg:col-span-2 flex flex-col gap-4'>
            {cartItems.length === 0 ? (
              <div className='lokii-card p-16 text-center flex flex-col items-center gap-6'>
                <div className='w-20 h-20 rounded-2xl bg-[#1c1c22] border border-[#2a2a30] flex items-center justify-center text-[#c5a059]'>
                  <ShoppingBag size={36} />
                </div>
                <div>
                  <h2 className='text-xl font-bold text-white mb-2'>Your cart is empty</h2>
                  <p className='text-xs text-zinc-400'>Discover our curated human-made collection today.</p>
                </div>
                <Link to="/shop">
                  <button className='lokii-gold-btn px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg'>
                    <ArrowLeft size={16} />
                    Explore Collection
                  </button>
                </Link>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div key={item.id} className='lokii-card p-6 flex flex-col sm:flex-row items-center gap-6'>
                    <div className='w-28 h-28 bg-[#111114] border border-[#222228] rounded-xl flex items-center justify-center p-3 flex-shrink-0'>
                      <img
                        src={item.image || item.thumbnail}
                        alt={item.name || item.title}
                        className='w-full h-full object-contain'
                      />
                    </div>

                    <div className='flex-grow text-center sm:text-left'>
                      <h3 className='text-base font-bold text-white mb-1'>{item.name || item.title}</h3>
                      <p className='text-xs text-[#c5a059] font-mono mb-4 uppercase'>{item.color || item.category || 'Atelier Series'}</p>

                      <div className='flex items-center justify-center sm:justify-start gap-4'>
                        <div className='flex items-center bg-[#121214] border border-[#2a2a30] rounded-xl p-1'>
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className='w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg transition cursor-pointer'
                          >
                            <Minus size={14} />
                          </button>
                          <span className='w-8 text-center text-xs font-bold text-white'>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className='w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg transition cursor-pointer'
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className='text-zinc-500 hover:text-red-400 transition p-2 cursor-pointer'
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    <div className='text-center sm:text-right'>
                      <p className='text-xl font-black text-[#c5a059]'>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      <p className='text-xs text-zinc-500 font-mono'>₹{item.price.toLocaleString('en-IN')} each</p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          <div className='lg:col-span-1'>
            <div className='lokii-card p-8 sticky top-28'>
              <h3 className='text-lg font-bold text-white mb-6 pb-4 border-b border-[#222228]'>Order Summary & Checkout</h3>

              <form onSubmit={handleCheckout} className='flex flex-col gap-4 mb-6'>
                <div>
                  <label className='text-[11px] font-mono text-zinc-400 uppercase mb-1 block'>Full Name</label>
                  <div className='relative'>
                    <User size={14} className='absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500' />
                    <input
                      type='text'
                      required
                      placeholder='Enter Your Name'
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className='w-full bg-[#121214] border border-[#26262c] rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-zinc-600 focus:border-[#c5a059] outline-none'
                    />
                  </div>
                </div>

                <div>
                  <label className='text-[11px] font-mono text-zinc-400 uppercase mb-1 block'>Email Address</label>
                  <div className='relative'>
                    <Mail size={14} className='absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500' />
                    <input
                      type='email'
                      required
                      placeholder='Enter Your Mail'
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className='w-full bg-[#121214] border border-[#26262c] rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-zinc-600 focus:border-[#c5a059] outline-none'
                    />
                  </div>
                </div>

                <div>
                  <label className='text-[11px] font-mono text-zinc-400 uppercase mb-1 block'>Phone Number</label>
                  <div className='relative'>
                    <Phone size={14} className='absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500' />
                    <input
                      type='tel'
                      required
                      placeholder='Enter Your Contact'
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className='w-full bg-[#121214] border border-[#26262c] rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-zinc-600 focus:border-[#c5a059] outline-none'
                    />
                  </div>
                </div>

                <div className='pt-2 border-t border-[#222228] flex flex-col gap-2 text-xs text-zinc-400'>
                  <div className='flex justify-between'>
                    <span>Subtotal</span>
                    <span className='text-white font-mono font-semibold'>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Pan-India Shipping</span>
                    <span className='text-emerald-400 font-mono font-semibold'>FREE</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>GST (18%)</span>
                    <span className='text-white font-mono font-semibold'>₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className='flex justify-between items-center py-3 border-y border-[#222228] my-2'>
                  <span className='text-sm font-bold text-white'>Total (INR)</span>
                  <span className='text-xl font-black text-[#c5a059] font-mono'>₹{total.toLocaleString('en-IN')}</span>
                </div>

                <button
                  type='submit'
                  disabled={cartItems.length === 0}
                  className='w-full lokii-gold-btn py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg'
                >
                  <ShieldCheck size={16} />
                  Complete Secure Purchase
                </button>
              </form>

              <p className='text-center text-[11px] text-zinc-500 font-mono'>
                💡 Orders instantly log to your Merchant Dashboard for live tracking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
