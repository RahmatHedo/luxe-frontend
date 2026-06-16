import React, { useState } from 'react';

export default function ProductQuickModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    onClose();
  };

  const maxQty = Math.min(product.stock, 10);

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-[90] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-zinc-950 border border-white/10 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
        style={{ animation: 'slideUp 0.3s ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col sm:flex-row">
          {/* Product Image */}
          <div className="sm:w-56 aspect-square bg-white/5 flex-shrink-0 relative overflow-hidden">
            <img
              src={product.imageUrl || '/parfumm.png'}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover p-6"
            />
            {/* Stock badge */}
            <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs text-amber-300 border border-white/10">
              {product.stock} in stock
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <p className="text-amber-300 text-xs tracking-widest uppercase mb-2">Signature Scent</p>
              <h2 className="text-2xl font-bold text-white mb-3">{product.name}</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{product.description}</p>
              <p className="text-3xl font-bold text-amber-400 mb-6">
                Rp {(product.price * quantity).toLocaleString()}
              </p>
            </div>

            <div>
              {/* Quantity Selector */}
              <div className="mb-4">
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-black border border-white/10 rounded-xl px-4 py-2">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="text-gray-400 hover:text-white text-lg font-bold w-6 h-6 flex items-center justify-center transition-colors"
                    >
                      −
                    </button>
                    <span className="text-white font-bold text-lg w-6 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => Math.min(maxQty, q + 1))}
                      className="text-gray-400 hover:text-white text-lg font-bold w-6 h-6 flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-gray-500 text-sm">max {maxQty}</span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAdd}
                disabled={product.stock <= 0}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-black font-bold transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {product.stock <= 0 ? 'Out of Stock' : `Add ${quantity} to Cart`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
