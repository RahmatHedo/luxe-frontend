import React from 'react';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Gambar */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/30 to-purple-500/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-50"></div>
          <div className="relative">
            <img
              src="/fotoproduk.png"
              alt="Luxury Perfume"
              width={500}
              height={500}
              className="rounded-3xl shadow-2xl object-cover w-full transform group-hover:scale-105 transition-transform duration-500 border border-white/10"
            />
          </div>
        </div>

        {/* Teks */}
        <div className="space-y-6">
          <div className="inline-block">
            <span className="text-amber-300 text-sm tracking-[0.3em] font-light uppercase">About Us</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Crafted with<br/>Passion & Precision
          </h2>
          
          <div className="h-1 w-20 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"></div>
          
          <p className="text-gray-400 leading-relaxed text-lg font-light">
            At <span className="text-amber-300 font-semibold">LUXE Perfume</span>, we craft luxury fragrances using 
            premium essential oils sourced from France, Dubai, and Italy.
          </p>
          
          <p className="text-gray-400 leading-relaxed text-lg font-light">
            Our mission is to create scents that reflect elegance, confidence, and unforgettable character. 
            Each fragrance is blended carefully to achieve a perfect balance of identity and luxury.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-300">100%</div>
              <div className="text-sm text-gray-500 mt-1">Premium</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-300">3+</div>
              <div className="text-sm text-gray-500 mt-1">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-300">100+</div>
              <div className="text-sm text-gray-500 mt-1">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
