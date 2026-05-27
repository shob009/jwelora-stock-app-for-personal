import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { Search, SlidersHorizontal, Image as ImageIcon, ChevronRight, Check } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onEditProduct: (product: Product) => void;
  onMarkSold: (id: string) => void;
}

export function ProductList({ products, onEditProduct, onMarkSold }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))].filter(Boolean);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => b.updatedAt - a.updatedAt);
  }, [products, searchTerm, categoryFilter]);

  return (
    <div className="pb-24 bg-[#F9F9F7] min-h-screen">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-[#F9F9F7]/90 backdrop-blur-md px-5 py-4 border-b border-[#F0F0F0]">
        <h1 className="font-serif text-2xl font-semibold text-[#1A1A1A] mb-4">Inventory</h1>
        
        {/* Search Bar */}
        <div className="relative mb-3">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-colors shadow-sm"
            placeholder="Search collections..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto hide-scrollbar space-x-2 pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-[10px] uppercase tracking-wider font-bold transition-colors border ${
                categoryFilter === cat 
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
                  : 'bg-white text-gray-500 border-[#F0F0F0] hover:border-[#C5A059]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="px-5 pt-4 space-y-3">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-zinc-300">
            <PackageSearchIcon className="mx-auto h-12 w-12 text-zinc-300 mb-3" />
            <p className="text-zinc-500 font-medium">No products found</p>
            <p className="text-zinc-400 text-sm mt-1">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          filteredProducts.map(product => (
            <div 
              key={product.id} 
              className={`bg-white rounded-2xl p-3 shadow-sm border border-[#F0F0F0] flex items-center gap-4 transition-colors hover:border-[#C5A059] active:scale-[0.98] ${product.quantity === 0 ? 'opacity-60 bg-[#F9F9F9]' : ''}`}
            >
              <div 
                className={`w-16 h-16 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center cursor-pointer ${product.quantity === 0 ? 'bg-gray-200' : 'bg-[#F5F5F0] text-[#C5A059]'}`}
                onClick={() => onEditProduct(product)}
              >
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className={`w-full h-full object-cover ${product.quantity === 0 ? 'grayscale' : ''}`} />
                ) : (
                  <ImageIcon className="w-6 h-6" />
                )}
              </div>
              
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div onClick={() => onEditProduct(product)} className="cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`text-sm font-semibold truncate pr-2 leading-tight ${product.quantity === 0 ? 'text-gray-500 line-through' : 'text-[#1A1A1A]'}`}>{product.name}</h3>
                    {product.quantity > 0 ? (
                       <span className="text-[10px] font-bold text-[#C5A059]">{product.material}</span>
                    ) : (
                       <span className="text-[10px] font-bold bg-gray-300 text-white px-2 rounded-full">SOLD</span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-400">SKU: {product.sku} • {product.category}</p>
                </div>
                
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      product.quantity > 5 ? 'bg-green-100 text-green-700' : 
                      product.quantity > 0 ? 'bg-amber-100 text-amber-700' : 'text-gray-400 bg-transparent px-0'
                    }`}>
                      {product.quantity > 0 ? `QTY: ${product.quantity}` : 'Out of Stock'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${product.quantity === 0 ? 'text-gray-400' : 'text-[#1A1A1A]'}`}>${product.sellingPrice}</span>
                    {product.quantity > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkSold(product.id);
                        }}
                        className="bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-[#C5A059] active:bg-[#C5A059]/30 p-1.5 rounded-lg transition-colors ml-1"
                        aria-label="Mark Sold"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Just a fallback icon since I can't import PackageSearch directly from lucide-react if I used it elsewhere, but it's fine.
function PackageSearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14M16.5 9.4 7.55 4.24M3.29 7 12 12.06l8.71-5.06M12 22.08V12" />
      <circle cx="18" cy="18" r="3" />
      <path d="m22 22-1.5-1.5" />
    </svg>
  )
}
