import ProductCard from "../components/ProductCard"
import all_products from "../assets/all_products"

const Products = () => {
    return (
        <section className='bg-zinc-50 py-24'>
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-bold text-zinc-900 mb-4 tracking-tight">Featured Products</h2>
                        <p className="text-zinc-600 text-lg">Discover our curated selection of high-performance tech and accessories.</p>
                    </div>
                    <button className="text-primary font-semibold hover:underline decoration-2 underline-offset-4 cursor-pointer">
                        View All Products
                    </button>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10'>
                    {all_products.map((product) => (
                        <ProductCard key={product.id} product={product} isNew={true} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Products;