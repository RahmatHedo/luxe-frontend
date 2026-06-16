import React from 'react';

export default function CartSidebar({
  isCartOpen,
  setIsCartOpen,
  cart,
  removeFromCart,
  updateQuantity,
  cartTotal,
  checkoutForm,
  setCheckoutForm,
  handleCheckout,
  isCheckingOut
}) {
  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" 
        onClick={() => setIsCartOpen(false)}
      ></div>

      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-zinc-950 border-l border-white/10 z-[70] shadow-2xl flex flex-col transform transition-transform duration-300 translate-x-0">
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/50">
          <h2 className="text-xl font-bold text-amber-300 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            Your Cart
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
              <svg className="w-16 h-16 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.productId} className="flex gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="w-20 h-20 bg-black/50 rounded-xl overflow-hidden border border-white/5">
                    <img src={item.product.imageUrl || '/parfumm.png'} alt={item.product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover p-2" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-sm line-clamp-2 pr-4">{item.product.name}</h4>
                      <button onClick={() => removeFromCart(item.productId)} className="text-gray-500 hover:text-red-400 p-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-amber-400 font-bold text-sm">Rp {item.product.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3 bg-black rounded-lg border border-white/10 px-2 py-1">
                        <button onClick={() => updateQuantity(item.productId, -1)} className="text-gray-400 hover:text-white w-5 h-5 flex items-center justify-center">-</button>
                        <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, 1)} className="text-gray-400 hover:text-white w-5 h-5 flex items-center justify-center">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="border-t border-white/10 pt-6 mt-6">
                <h3 className="text-lg font-bold mb-4 text-amber-300">Checkout Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-400 ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" required value={checkoutForm.name} onChange={(e) => setCheckoutForm({...checkoutForm, name: e.target.value})} className="w-full mt-1 p-3 bg-black border border-white/10 rounded-xl focus:border-amber-400 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 ml-1">Email</label>
                    <input type="email" placeholder="john@example.com" required value={checkoutForm.email} onChange={(e) => setCheckoutForm({...checkoutForm, email: e.target.value})} className="w-full mt-1 p-3 bg-black border border-white/10 rounded-xl focus:border-amber-400 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 ml-1">Phone Number</label>
                    <input type="tel" placeholder="08123456789" required value={checkoutForm.phone} onChange={(e) => setCheckoutForm({...checkoutForm, phone: e.target.value})} className="w-full mt-1 p-3 bg-black border border-white/10 rounded-xl focus:border-amber-400 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 ml-1">Shipping Address</label>
                    <textarea placeholder="Full Address" required rows="3" value={checkoutForm.address} onChange={(e) => setCheckoutForm({...checkoutForm, address: e.target.value})} className="w-full mt-1 p-3 bg-black border border-white/10 rounded-xl focus:border-amber-400 outline-none text-sm resize-none"></textarea>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-black/80 border-t border-white/10 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400">Total</span>
              <span className="text-2xl font-bold text-amber-400">Rp {cartTotal.toLocaleString()}</span>
            </div>
            <button 
              onClick={handleCheckout} 
              disabled={isCheckingOut || !checkoutForm.phone || !checkoutForm.address}
              className={`w-full py-4 rounded-xl font-bold text-black transition-all ${isCheckingOut || !checkoutForm.phone || !checkoutForm.address ? 'bg-amber-700/50 cursor-not-allowed' : 'bg-gradient-to-r from-amber-400 to-amber-600 hover:to-amber-500 shadow-lg shadow-amber-500/20'}`}
            >
              {isCheckingOut ? 'Processing...' : 'Checkout Now'}
            </button>
            {(!checkoutForm.phone || !checkoutForm.address) && (
              <p className="text-xs text-red-400 text-center mt-2">Please fill phone & address</p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
