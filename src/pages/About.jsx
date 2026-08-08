import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Award, Users, Heart, Sparkles } from 'lucide-react'

const About = () => {
    return (
        <div className='min-h-[80vh] bg-slate-50 py-20 px-6'>
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <div className='inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4'>
                        <Sparkles size={14} /> Trusted store 
                    </div>
                    <h1 className='text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight'>About Lokii Store</h1>
                    <p className='text-lg text-slate-600 max-w-3xl mx-auto'>
                        Your trusted destination for premium tech and lifestyle products. We're committed to delivering human-crafted excellence in every purchase across India.
                    </p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-16'>
                    <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow'>
                        <div className='bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-indigo-600'>
                            <ShoppingBag size={32} />
                        </div>
                        <h3 className='text-2xl font-bold text-slate-900 mb-4'>Our Mission</h3>
                        <p className='text-slate-600 leading-relaxed'>
                            To provide our customers with the highest quality tech products and exceptional service in INR. We curate only the best products that meet our rigorous standards for performance and design.
                        </p>
                    </div>

                    <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow'>
                        <div className='bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-indigo-600'>
                            <Award size={32} />
                        </div>
                        <h3 className='text-2xl font-bold text-slate-900 mb-4'>Quality Promise</h3>
                        <p className='text-slate-600 leading-relaxed'>
                            Every product in our Lokii catalog is carefully selected and tested. We stand behind what we sell with comprehensive warranties and hassle-free returns.
                        </p>
                    </div>

                    <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow'>
                        <div className='bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-indigo-600'>
                            <Users size={32} />
                        </div>
                        <h3 className='text-2xl font-bold text-slate-900 mb-4'>Our Team</h3>
                        <p className='text-slate-600 leading-relaxed'>
                            We're a passionate team of tech enthusiasts and customer service experts. Our goal is to help you find the perfect products for your daily lifestyle.
                        </p>
                    </div>

                    <div className='bg-white p-8 rounded-3xl border border-slate-100 premium-shadow'>
                        <div className='bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-indigo-600'>
                            <Heart size={32} />
                        </div>
                        <h3 className='text-2xl font-bold text-slate-900 mb-4'>Customer First</h3>
                        <p className='text-slate-600 leading-relaxed'>
                            Your satisfaction is our priority. We're here to support you before, during, and after your purchase with dedicated 24/7 customer service.
                        </p>
                    </div>
                </div>

                <div className='bg-white p-12 rounded-3xl border border-slate-100 premium-shadow text-center'>
                    <h2 className='text-3xl font-bold text-slate-900 mb-4'>Ready to Shop at Lokii Store?</h2>
                    <p className='text-slate-600 mb-8'>Explore our curated collection of premium human-made products</p>
                    <Link to="/shop" className='cursor-pointer'>
                        <button className='bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 px-10 rounded-2xl transition-all cursor-pointer shadow-lg'>
                            Browse Products
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default About
