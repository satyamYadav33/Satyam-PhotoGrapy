
import React from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAI: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOpenAI }) => {
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Updated to Satyam FootGraphy */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <h1 className="text-xl font-bold tracking-tight text-black">
              Satyam <span className="font-light italic text-gray-500">FootGraphy</span>
            </h1>
          </div>

          {/* Nav Links - Desktop - Functional with IDs */}
          <div className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest">
            <a 
              href="#products" 
              onClick={scrollTo('products')} 
              className="text-gray-400 hover:text-black transition-colors"
            >
              Shop All
            </a>
            <a 
              href="#categories" 
              onClick={scrollTo('categories')} 
              className="text-gray-400 hover:text-black transition-colors"
            >
              Collections
            </a>
            <a 
              href="#our-story" 
              onClick={scrollTo('our-story')} 
              className="text-gray-400 hover:text-black transition-colors"
            >
              Our Story
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5">
             <button 
              onClick={onOpenAI}
              className="text-gray-400 hover:text-black transition-colors flex items-center space-x-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-widest">AI Guide</span>
            </button>
            
            <button className="text-gray-400 hover:text-black transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            
            <button 
              onClick={onOpenCart}
              className="relative text-gray-400 hover:text-black transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
