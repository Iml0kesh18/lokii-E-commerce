import React, { useEffect, useState } from 'react';
import axios from 'axios';
import all_products from '../assets/all_products';
import ProductCard from '../components/ProductCard';
import { Search, Loader2, Sparkles } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        const [laptops, smartphones, tablets] = await Promise.all([
          axios.get('https://dummyjson.com/products/category/laptops').catch(() => ({ data: { products: [] } })),
          axios.get('https://dummyjson.com/products/category/smartphones').catch(() => ({ data: { products: [] } })),
          axios.get('https://dummyjson.com/products/category/tablets').catch(() => ({ data: { products: [] } }))
        ]);

        const apiProducts = [
          ...(laptops.data.products || []),
          ...(smartphones.data.products || []),
          ...(tablets.data.products || [])
        ];

        setProducts([...all_products, ...apiProducts]);
        setLoading(false);
      } catch (err) {
        setProducts(all_products);
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  const filtered = products.filter(p => {
    const name = p.name || p.title || '';
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className='min-h-[85vh] bg-[#0c0c0e] py-16 px-6'>
      <div className='max-w-7xl mx-auto'>
        
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 pb-8 border-b border-[#222228]'>
          <div>
            <div className='inline-flex items-center gap-2 bg-[#1c1c22] border border-[#2e2e38] text-[#c5a059] px-3.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-widest mb-3'>
              <Sparkles size={12} /> Curated Atelier Collection
            </div>
            <h1 className='text-3xl md:text-4xl font-extrabold text-white tracking-tight'>Lokii Store Catalog</h1>
          </div>

          <div className='relative w-full md:w-80'>
            <Search className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500' size={16} />
            <input
              type="text"
              placeholder="Search artisanal tech..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='w-full bg-[#161619] border border-[#26262c] rounded-xl py-3 pl-11 pr-4 text-xs text-white placeholder-zinc-500 focus:border-[#c5a059] outline-none transition'
            />
          </div>
        </div>

        {loading ? (
          <div className='flex flex-col items-center justify-center py-32 text-zinc-500'>
            <Loader2 className='animate-spin mb-4 text-[#c5a059]' size={36} />
            <p className='text-xs font-mono tracking-wider uppercase'>Loading human-crafted collection...</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {filtered.map((product) => (
              <ProductCard
                key={product.id + (product.title ? '-api' : '-local')}
                product={product}
                isNew={product.id <= 5}
              />
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className='text-center py-20'>
            <p className='text-zinc-400 text-sm mb-3'>No products found matching "{searchTerm}"</p>
            <button onClick={() => setSearchTerm('')} className='text-[#c5a059] text-xs font-bold uppercase tracking-wider hover:underline'>
              Reset Search
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Shop;
