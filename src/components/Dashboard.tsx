import React from 'react';
import { Product } from '../types';
import { AlertTriangle, TrendingUp, Package, DollarSign, LogOut } from 'lucide-react';

interface DashboardProps {
  products: Product[];
  onLogout: () => void;
  onGoToInventory: () => void;
}

export function Dashboard({ products, onLogout, onGoToInventory }: DashboardProps) {
  const lowStockThreshold = 5;
  const lowStockItems = products.filter(p => p.quantity > 0 && p.quantity <= lowStockThreshold);
  const outOfStockItems = products.filter(p => p.quantity === 0);
  
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.sellingPrice * p.quantity), 0);
  const totalSales = products.reduce((sum, p) => sum + (p.soldCount * p.sellingPrice), 0);
  const itemsSold = products.reduce((sum, p) => sum + p.soldCount, 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="pb-24 bg-[#F9F9F7] min-h-screen">
      {/* Header */}
      <header className="px-6 pt-10 pb-4 text-center relative">
        <h1 className="text-2xl tracking-widest font-serif text-[#1A1A1A] uppercase">Jwelora</h1>
        <p className="text-[10px] text-[#C5A059] uppercase tracking-[0.2em] font-medium mt-1">Wear Your Vibe</p>
        <button 
          onClick={onLogout}
          className="absolute right-6 top-10 p-2 bg-[#F5F5F0] rounded-full text-[#1A1A1A] hover:bg-[#E5E5E5] transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      <div className="px-6 py-4 flex space-x-3 mb-2">
        <div className="flex-1 bg-[#1A1A1A] p-4 rounded-2xl text-white shadow-lg">
          <p className="text-[10px] opacity-60 uppercase tracking-[0.2em] mb-1">Total Sales</p>
          <p className="text-xl font-semibold text-white">{formatCurrency(totalSales)}</p>
        </div>
        <div className="flex-1 bg-white border border-[#E5E5E5] p-4 rounded-2xl shadow-sm">
          <p className="text-[10px] text-[#C5A059] uppercase font-bold tracking-[0.2em] mb-1">Stock Value</p>
          <p className="text-xl font-semibold text-[#1A1A1A]">{formatCurrency(totalValue)}</p>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Alerts Section */}
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#1A1A1A] mb-4">Inventory Alerts</h2>
          
          {(outOfStockItems.length === 0 && lowStockItems.length === 0) && (
            <div className="bg-[#F9F9F9] p-6 rounded-2xl border border-[#F0F0F0] text-center opacity-60">
              <p className="text-gray-500 text-sm">All inventory levels look good.</p>
            </div>
          )}

          {outOfStockItems.length > 0 && (
            <div className="bg-red-50 border border-red-100 p-5 rounded-2xl mb-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="text-red-500 w-5 h-5" />
                <h3 className="font-semibold text-red-900">Out of Stock ({outOfStockItems.length})</h3>
              </div>
              <div className="space-y-3">
                {outOfStockItems.slice(0, 3).map(p => (
                  <div key={p.id} className="flex justify-between items-center bg-white p-3 rounded-xl border border-red-100">
                    <span className="font-medium text-[#1A1A1A] truncate max-w-[60%]">{p.name}</span>
                    <span className="text-[10px] uppercase font-bold bg-red-500 text-white px-2 py-1 rounded-full">Empty</span>
                  </div>
                ))}
                {outOfStockItems.length > 3 && (
                  <button onClick={onGoToInventory} className="text-[10px] uppercase font-bold tracking-widest text-red-600 w-full text-center mt-2">View All Empty</button>
                )}
              </div>
            </div>
          )}

          {lowStockItems.length > 0 && (
            <div className="bg-white border border-[#E5E5E5] p-5 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                   <AlertTriangle className="text-red-500 w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-[#1A1A1A]">Low Stock ({lowStockItems.length})</h3>
              </div>
              <div className="space-y-3">
                {lowStockItems.slice(0, 3).map(p => (
                  <div key={p.id} className="flex justify-between items-center bg-white p-3 rounded-2xl border border-[#F0F0F0]">
                    <span className="text-sm font-semibold text-[#1A1A1A] truncate max-w-[60%]">{p.name}</span>
                    <span className="text-[10px] uppercase font-bold text-red-500">{p.quantity} left</span>
                  </div>
                ))}
                {lowStockItems.length > 3 && (
                  <button onClick={onGoToInventory} className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] w-full text-center mt-2">View All Low Stock</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
