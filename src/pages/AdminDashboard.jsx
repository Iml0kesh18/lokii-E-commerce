import React, { useState, useEffect } from 'react';
import { Package, ShieldCheck, DollarSign, Users, Clock, CheckCircle, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem('lokii_merchant_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // Initial mock human order for demonstration
      const initialMock = [
        {
          id: 'LOKI-9842',
          customer: 'Aarav Sharma', 
          email: 'aarav@example.com',
          phone: '+91 98765 43210',
          items: [{ name: 'Lokii Pro MacBook Ultra', price: 84999, quantity: 1 }],
          total: 100299,
          timestamp: new Date(Date.now() - 3600000 * 2).toLocaleString(),
          status: 'Confirmed & Paid (INR)'
        }
      ];
      setOrders(initialMock);
      localStorage.setItem('lokii_merchant_orders', JSON.stringify(initialMock));
    }
  }, []);

  const clearOrders = () => {
    localStorage.removeItem('lokii_merchant_orders');
    setOrders([]);
    toast.success('All order logs cleared successfully', {
      style: { borderRadius: '12px', background: '#161619', color: '#f4f4f6', border: '1px solid #2a2a30', fontSize: '13px' },
      iconTheme: { primary: '#c5a059', secondary: '#121214' }
    });
  };

  const totalRevenue = orders.reduce((acc, o) => acc + (o.total || 0), 0);

  return (
    <div className='min-h-[85vh] bg-[#0c0c0e] py-16 px-6'>
      <div className='max-w-7xl mx-auto'>
        
        {/* Header */}
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-[#222228] gap-4'>
          <div>
            <div className='inline-flex items-center gap-2 bg-[#1c1c22] border border-[#2e2e38] text-[#c5a059] px-3.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-widest mb-2'>
              <ShieldCheck size={12} /> Merchant Control Center
            </div>
            <h1 className='text-3xl font-extrabold text-white tracking-tight'>Lokii Store Live Order Tracker</h1>
          </div>
          <div className='flex items-center gap-4'>
            <Link to="/shop" className='lokii-gold-btn px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold'>
              View Storefront
            </Link>
            {orders.length > 0 && (
              <button 
                onClick={clearOrders}
                className='bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5'
              >
                <Trash2 size={14} /> Clear Logs
              </button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
          <div className='lokii-card p-6 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-xl bg-[#1c1c22] border border-[#2e2e38] flex items-center justify-center text-[#c5a059]'>
              <Package size={24} />
            </div>
            <div>
              <p className='text-xs text-zinc-400 uppercase tracking-wider font-mono'>Total Orders</p>
              <p className='text-2xl font-black text-white'>{orders.length}</p>
            </div>
          </div>

          <div className='lokii-card p-6 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-xl bg-[#1c1c22] border border-[#2e2e38] flex items-center justify-center text-[#c5a059]'>
              <DollarSign size={24} />
            </div>
            <div>
              <p className='text-xs text-zinc-400 uppercase tracking-wider font-mono'>Total Revenue (INR)</p>
              <p className='text-2xl font-black text-[#c5a059] font-mono'>₹{totalRevenue.toLocaleString('en-IN')}</p>
            </div>
          </div>

          <div className='lokii-card p-6 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-xl bg-[#1c1c22] border border-[#2e2e38] flex items-center justify-center text-[#c5a059]'>
              <CheckCircle size={24} />
            </div>
            <div>
              <p className='text-xs text-zinc-400 uppercase tracking-wider font-mono'>Gateway Status</p>
              <p className='text-sm font-bold text-emerald-400 flex items-center gap-1.5 mt-1'>
                <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse'></span> Active (INR Pay)
              </p>
            </div>
          </div>
        </div>

        {/* Orders Table / List */}
        <div className='lokii-card overflow-hidden'>
          <div className='p-6 border-b border-[#222228] flex justify-between items-center'>
            <h2 className='text-lg font-bold text-white'>Real-Time Purchase Transactions</h2>
            <span className='text-xs text-zinc-500 font-mono'>Auto-saved in Local Storage</span>
          </div>

          {orders.length === 0 ? (
            <div className='p-16 text-center text-zinc-500'>
              <Package size={48} className='mx-auto mb-3 text-zinc-600' />
              <p className='text-sm font-medium mb-1'>No orders recorded yet.</p>
              <p className='text-xs text-zinc-600'>When a customer places an order on your store, it will instantly appear here in real time!</p>
            </div>
          ) : (
            <div className='divide-y divide-[#222228]'>
              {orders.map((order, idx) => (
                <div key={idx} className='p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-[#18181c] transition'>
                  <div className='flex flex-col gap-1.5'>
                    <div className='flex items-center gap-3'>
                      <span className='text-xs font-mono bg-[#1c1c22] text-[#c5a059] px-2.5 py-1 rounded border border-[#2e2e38] font-bold'>
                        {order.id}
                      </span>
                      <span className='text-sm font-bold text-white'>{order.customer}</span>
                      <span className='text-xs text-zinc-400'>({order.email || 'customer@lokiistore.in'})</span>
                    </div>
                    <p className='text-xs text-zinc-400 font-mono flex items-center gap-2 mt-1'>
                      <Clock size={12} /> {order.timestamp} &bull; <span className='text-emerald-400 font-semibold'>{order.status}</span>
                    </p>
                    <div className='mt-2 flex flex-wrap gap-2'>
                      {order.items.map((item, i) => (
                        <span key={i} className='text-xs bg-[#121214] border border-[#26262c] text-zinc-300 px-3 py-1 rounded-lg'>
                          {item.name} &times; {item.quantity} (₹{(item.price * item.quantity).toLocaleString('en-IN')})
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className='text-right md:text-right flex md:flex-col justify-between w-full md:w-auto items-center md:items-end border-t md:border-t-0 pt-4 md:pt-0 border-[#222228]'>
                    <span className='text-xs text-zinc-500 uppercase font-mono'>Total Paid</span>
                    <span className='text-xl font-black text-[#c5a059] font-mono'>₹{order.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
