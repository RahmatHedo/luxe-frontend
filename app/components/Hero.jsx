import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 px-6 min-h-screen flex items-center justify-center overflow-hidden z-10">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=2000')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      
      <div className="relative max-w-5xl mx-auto text-center z-10">
        <div className="inline-block mb-6">
          <span className="px-4 py-1.5 rounded-full border border-amber-300/30 text-amber-300 text-xs font-semibold tracking-widest uppercase bg-amber-500/10 backdrop-blur-sm">
            Est. 2024
          </span>
        </div>
        
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
          The Essence of <br />
          <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent italic">
            True Elegance
          </span>
        </h2>
        
        <p className="mt-6 text-gray-400 text-xl leading-relaxed max-w-2xl mx-auto font-light">
          Luxury fragrance handcrafted with the finest ingredients — made for confidence, class, and unforgettable presence.
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#produk"
            className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50 overflow-hidden w-full sm:w-auto"
          >
            <span className="relative z-10">Explore Collection</span>
            <span className="relative z-10 group-hover:translate-x-1 transition-transform">→</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          
          <a
            href="#about"
            className="inline-flex items-center justify-center gap-3 border-2 border-white/20 text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm w-full sm:w-auto"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
