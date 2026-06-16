import React, { useState, useEffect } from 'react';

export default function Navbar({ cart, setIsCartOpen, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch(e) {}
    }
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        <h1 className="text-2xl font-bold tracking-[0.3em] bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300 cursor-pointer">
          LUXE
        </h1>

        <ul className="hidden md:flex gap-10 text-sm font-light tracking-wider items-center">
          <a href="#home" className="relative group">
            <span className="hover:text-amber-300 transition-colors duration-300">Home</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#about" className="relative group">
            <span className="hover:text-amber-300 transition-colors duration-300">About</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#produk" className="relative group">
            <span className="hover:text-amber-300 transition-colors duration-300">Collection</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#contact" className="relative group">
            <span className="hover:text-amber-300 transition-colors duration-300">Contact</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          
          {/* Cart Toggle */}
          <button onClick={() => setIsCartOpen(true)} className="relative hover:text-amber-300 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cart.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </button>
          
          {/* User Auth Link */}
          {mounted ? (
            user ? (
              <a href={user.role === 'ADMIN' ? "/admin" : "#"} className="ml-4 px-4 py-2 border border-amber-300/50 text-amber-300 rounded hover:bg-amber-300 hover:text-black transition-colors"
                 onClick={(e) => {
                   if (user.role !== 'ADMIN') {
                      e.preventDefault();
                      localStorage.removeItem('user');
                      localStorage.removeItem('token');
                      window.location.reload();
                   }
                 }}
              >
                {user.role === 'ADMIN' ? 'Dashboard' : 'Logout'}
              </a>
            ) : (
              <a href="/login" className="ml-4 px-4 py-2 bg-amber-500 text-black font-semibold rounded hover:bg-amber-600 transition-colors">
                Sign In
              </a>
            )
          ) : (
            <div className="ml-4 w-20 h-9"></div>
          )}
        </ul>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-amber-300 hover:text-amber-400"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-3xl border-b border-white/10 absolute w-full left-0 z-40">
          <div className="flex flex-col p-6 space-y-4">
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-300">Home</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-300">About</a>
            <a href="#produk" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-300">Produk</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-300">Contact</a>
            <button onClick={() => { setIsMobileMenuOpen(false); setIsCartOpen(true); }} className="hover:text-amber-300 flex items-center gap-2">
              Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </button>
            {mounted ? (
              user ? (
                <a href={user.role === 'ADMIN' ? "/admin" : "#"} className="mt-2 px-6 py-2 border border-amber-300/50 text-amber-300 rounded"
                   onClick={(e) => {
                     if (user.role !== 'ADMIN') {
                        e.preventDefault();
                        localStorage.removeItem('user');
                        localStorage.removeItem('token');
                        window.location.reload();
                     }
                   }}
                >
                  {user.role === 'ADMIN' ? 'Dashboard' : 'Logout'}
                </a>
              ) : (
                <a href="/login" className="mt-2 px-6 py-2 bg-amber-500 text-black text-center rounded font-bold">
                  Sign In
                </a>
              )
            ) : (
              <div className="mt-2 h-10 w-full"></div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
