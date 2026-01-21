
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] w-full flex items-center overflow-hidden bg-gray-50">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/fashion/1920/1080" 
          alt="Hero Fashion" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-xl">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-[0.3em] bg-white/20 backdrop-blur-md rounded-full">
            Autumn / Winter 2024
          </span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Elegance in <br /> Every Detail
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
            Discover a curated collection of minimalist essentials designed for the modern lifestyle. Quality that speaks for itself.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-all rounded-sm shadow-xl">
              Shop Collection
            </button>
            <button className="px-8 py-4 border border-white text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all rounded-sm">
              View Lookbook
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
