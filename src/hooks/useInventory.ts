import { useState, useEffect } from 'react';
import { Product } from '../types';

const STORAGE_KEY = 'jwelora_inventory_v1';

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse inventory data", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  }, [products, isLoaded]);

  const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'soldCount'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      soldCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const markSold = (id: string, qty: number = 1) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id && p.quantity >= qty) {
          return {
            ...p,
            quantity: p.quantity - qty,
            soldCount: (p.soldCount || 0) + qty,
            updatedAt: Date.now(),
          };
        }
        return p;
      })
    );
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    markSold,
  };
}
