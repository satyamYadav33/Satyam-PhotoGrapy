
import React, { useState, useEffect, useCallback } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIShoppingGuide from './components/AIShoppingGuide';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white selection:bg-black selection:text-white">
      <Navbar 
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />
      
      <main>
        <Hero />

        {/* Categories Section - id="categories" */}
        <section id="categories" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-gray-400 mb-4">Explore our curation</h2>
              <h3 className="text-3xl font-bold tracking-tight">Shop by Category</h3>
            </div>
            <div className="mt-8 md:mt-0 flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
              {['All', ...CATEGORIES.map(c => c.name)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all border whitespace-nowrap ${
                    activeCategory === cat 
                      ? 'bg-black text-white border-black' 
                      : 'bg-transparent text-gray-500 border-gray-200 hover:border-black hover:text-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid - Updated to md:grid-cols-2 for desktop to match screenshot view */}
          <div id="products" className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 scroll-mt-16">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </section>

        {/* Brand Banner - id="our-story" */}
        <section id="our-story" className="bg-black py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-8 leading-tight">
              Captured with Purpose. <br /> Framed with Pride.
            </h2>
            <p className="text-gray-400 max-w-2xl text-lg leading-relaxed mb-12 font-light">
              We believe in conscious consumption. Every piece in our collection is sourced ethically and designed to last through seasons, not just trends.
            </p>
            <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-gray-100 transition-all rounded-sm shadow-2xl">
              Learn about our ethics
            </button>
          </div>
        </section>

        {/* Featured Selection */}
        <section className="py-20 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-square overflow-hidden rounded-sm group">
                <img 
                  src="https://picsum.photos/seed/editorial/1200/1200" 
                  alt="Editorial" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
              <div className="lg:pl-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">The Editorial</span>
                <h3 className="text-4xl font-bold tracking-tight mt-6 mb-8 leading-tight">Living with Less: <br /> A Guide to Minimalism</h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-10 font-light">
                  Our latest editorial explores how creating a minimalist environment can lead to more clarity, focus, and appreciation for the items that truly matter.
                </p>
                <a href="#" className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.3em] group">
                  Read Full Story 
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold tracking-tight mb-4">Join our community</h3>
            <p className="text-gray-500 mb-8 max-w-sm">Sign up for exclusive early access to drops and our weekly editorial.</p>
            <form className="w-full max-w-md flex space-x-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm transition-colors"
              />
              <button className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] rounded-sm hover:bg-gray-800 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <h2 className="text-xl font-bold tracking-tight uppercase mb-6">
                Satyam <span className="font-light italic text-gray-500">FootGraphy</span>
              </h2>
              <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-light">
                Modern essentials designed for the discerning individual. Quality-first, trend-second.
              </p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6">Shop</h4>
              <ul className="space-y-4 text-xs font-medium text-gray-500">
                <li><a href="#products" onClick={(e) => { e.preventDefault(); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-black transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6">Help</h4>
              <ul className="space-y-4 text-xs font-medium text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6">Legal</h4>
              <ul className="space-y-4 text-xs font-medium text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <p>© 2024 Satyam FootGraphy. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-black transition-colors">Instagram</a>
              <a href="#" className="hover:text-black transition-colors">Pinterest</a>
              <a href="#" className="hover:text-black transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />

      <AIShoppingGuide
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        products={PRODUCTS}
      />
      
      {/* Floating AI Button */}
      {!isAIOpen && (
        <button 
          onClick={() => setIsAIOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 z-30 group"
        >
          <div className="absolute inset-0 rounded-full animate-ping bg-black/20 group-hover:hidden"></div>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default App;
