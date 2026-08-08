import React from 'react'
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

const ContactUs = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent successfully! Our Lokii support team will contact you soon.', {
      style: {
        borderRadius: '16px',
        background: '#0f172a',
        color: '#fff',
        fontSize: '14px',
        fontWeight: '600'
      },
      iconTheme: {
        primary: '#6366f1',
        secondary: '#fff',
      },
    });
    e.target.reset();
  };

  return (
    <div className='min-h-[80vh] bg-slate-50 py-20 px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <div className='inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4'>
            <Sparkles size={14} /> 24/7 Support
          </div>
          <h1 className='text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight'>Bindaas gya aaplach store aahe!</h1>
          <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
            Have questions about our products or need assistance? Our Lokii team is here to help you.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-12'>
          <div className='lg:col-span-1 flex flex-col gap-8'>
            <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow flex items-start gap-4'>
              <div className='bg-indigo-50 p-4 rounded-2xl text-indigo-600'>
                <Mail size={24} />
              </div>
              <div>
                <h3 className='font-bold text-slate-900 mb-1'>Email Us</h3>
                <p className='text-slate-500 text-sm'>lokeshpatil5527@gmail.com</p>
                <p className='text-slate-500 text-sm'>info@lokiistore.in</p>
              </div>
            </div>

            <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow flex items-start gap-4'>
              <div className='bg-indigo-50 p-4 rounded-2xl text-indigo-600'>
                <Phone size={24} />
              </div>
              <div>
                <h3 className='font-bold text-slate-900 mb-1'>Call Us</h3>
                <p className='text-slate-500 text-sm'>+91 (800) 555-LOKII</p>
                <p className='text-slate-500 text-sm'>Mon-Sun: 9am - 6pm IST</p>
              </div>
            </div>

            <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow flex items-start gap-4'>
              <div className='bg-indigo-50 p-4 rounded-2xl text-indigo-600'>
                <MapPin size={24} />
              </div>
              <div>
                <h3 className='font-bold text-slate-900 mb-1'>Our Office</h3>
                <p className='text-slate-500 text-sm'>Navi Mumbai</p>
                <p className='text-slate-500 text-sm'>Navi Mumbai, Belapur 402206, India</p>
              </div>
            </div>
          </div>

          <div className='lg:col-span-2'>
            <div className='bg-white p-8 md:p-12 rounded-3xl border border-slate-100 premium-shadow'>
              <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-semibold text-slate-700 ml-1'>First Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Aarav"
                    className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all'
                  />
                </div>
                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-semibold text-slate-700 ml-1'>Last Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Sharma"
                    className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all'
                  />
                </div>
                <div className='md:col-span-2 flex flex-col gap-2'>
                  <label className='text-sm font-semibold text-slate-700 ml-1'>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="aarav@example.com"
                    className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all'
                  />
                </div>
                <div className='md:col-span-2 flex flex-col gap-2'>
                  <label className='text-sm font-semibold text-slate-700 ml-1'>Message</label>
                  <textarea
                    rows="5"
                    required
                    placeholder="How can we help you?"
                    className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all resize-none'
                  />
                </div>
                <div className='md:col-span-2 pt-4'>
                  <button type='submit' className='w-full md:w-auto bg-slate-900 text-white font-bold py-4 px-12 rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-600 transition-colors cursor-pointer shadow-lg'>
                    Send Message
                    <Send size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className='mt-12'>
          <div className='bg-white p-4 rounded-3xl border border-slate-100 premium-shadow overflow-hidden'>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.134591490217!2d77.0818!3d28.495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI5JzQyLjAiTiA3N8KwMDQnNTQuNSJF!5e0!3m2!1sen!2sin!4v1706000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '1.5rem' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokii Store Office Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs;
