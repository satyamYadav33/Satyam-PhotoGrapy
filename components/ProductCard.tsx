
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-sm">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {product.isNew && (
            <span className="bg-white text-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
              New
            </span>
          )}
          {product.isPopular && (
            <span className="bg-black text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
              Popular
            </span>
          )}
        </div>

        {/* Quick Add Overlay */}
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm text-black py-3 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 rounded-sm hover:bg-black hover:text-white"
        >
          Add to Bag
        </button>
      </div>
      
      <div className="mt-4 flex flex-col flex-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">{product.category}</p>
            <h3 className="text-sm font-medium text-gray-900 leading-tight">{product.name}</h3>
          </div>
          <p className="text-sm font-bold text-gray-900">${product.price.toFixed(2)}</p>
        </div>
        <p className="mt-2 text-xs text-gray-500 line-clamp-2">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
