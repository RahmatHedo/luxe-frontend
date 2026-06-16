import React from 'react';

export default function ProductList({ displayedProducts, onProductClick, addToCart, showAllProducts, setShowAllProducts, totalProducts }) {
  return (
    <section id="produk" className="relative py-32 px-6 z-10 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-amber-300 text-sm tracking-[0.3em] font-light uppercase">Our Collection</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Signature Scents
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onProductClick(product)}
              className="group relative bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/20 flex flex-col cursor-pointer"
            >
              <div className="aspect-square bg-white/5 relative overflow-hidden">
                <img 
                  src={product.imageUrl || '/parfumm.png'} 
                  alt={product.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover p-8 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 border border-white/10 rounded-full text-xs font-semibold text-amber-300">
                  {product.stock} left
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-black/70 backdrop-blur-sm text-amber-300 text-xs font-semibold px-4 py-2 rounded-full border border-amber-500/30">
                    View Details
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-amber-300 transition-colors">{product.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2 flex-1">{product.description}</p>
                
                <div className="flex items-end justify-between mt-auto">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Price</p>
                    <p className="text-xl font-bold text-amber-400">Rp {product.price.toLocaleString()}</p>
                  </div>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    disabled={product.stock <= 0}
                    className="w-12 h-12 rounded-full bg-amber-500 text-black flex items-center justify-center hover:bg-amber-400 hover:scale-110 hover:shadow-lg hover:shadow-amber-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Quick Add"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {totalProducts > 4 && (
          <div className="mt-16 text-center">
            <button 
              onClick={() => setShowAllProducts(!showAllProducts)}
              className="px-8 py-3 border border-amber-300/50 text-amber-300 rounded-full hover:bg-amber-300 hover:text-black transition-colors"
            >
              {showAllProducts ? 'Show Less' : 'View All Products'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
