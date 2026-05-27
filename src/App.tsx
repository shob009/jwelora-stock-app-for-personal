import React, { useState, useEffect } from 'react';
import { useInventory } from './hooks/useInventory';
import { ViewState, Product } from './types';
import { LoginScreen } from './components/LoginScreen';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/ProductList';
import { ProductForm } from './components/ProductForm';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  
  const { products, addProduct, updateProduct, deleteProduct, markSold } = useInventory();

  // Simple auth persistence using LocalStorage
  useEffect(() => {
    const auth = localStorage.getItem('jwelora_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('jwelora_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('jwelora_auth');
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  const handleChangeView = (view: ViewState) => {
    if (view === 'add') {
      setEditingProduct(undefined);
    }
    setCurrentView(view);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setCurrentView('edit');
  };

  const handleSaveProduct = (productData: Partial<Product>) => {
    if (currentView === 'edit' && editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData as any);
    }
    setCurrentView('inventory');
    setEditingProduct(undefined);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="font-sans text-[#1A1A1A] bg-[#F9F9F7] min-h-screen relative max-w-md mx-auto shadow-2xl border-x border-[#E5E5E5] overflow-hidden">
      <main className="h-full relative z-10 w-full overflow-hidden">
        {currentView === 'dashboard' && (
          <Dashboard 
            products={products} 
            onLogout={handleLogout} 
            onGoToInventory={() => handleChangeView('inventory')} 
          />
        )}
        
        {currentView === 'inventory' && (
          <ProductList 
            products={products} 
            onEditProduct={handleEditProduct} 
            onMarkSold={markSold} 
          />
        )}
        
        {(currentView === 'add' || currentView === 'edit') && (
          <ProductForm 
            product={editingProduct} 
            onSave={handleSaveProduct}
            onCancel={() => handleChangeView(currentView === 'edit' ? 'inventory' : 'dashboard')}
            onDelete={(id) => {
              deleteProduct(id);
              handleChangeView('inventory');
            }}
          />
        )}
      </main>

      {/* Hide bottom navigation when editing/adding to give form full focus */}
      {currentView !== 'add' && currentView !== 'edit' && (
        <BottomNav currentView={currentView} onChangeView={handleChangeView} />
      )}
    </div>
  );
}

