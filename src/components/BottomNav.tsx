import React from 'react';
import { LayoutDashboard, PackageSearch, PlusCircle } from 'lucide-react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  onChangeView: (view: Exclude<ViewState, 'edit'>) => void;
}

export function BottomNav({ currentView, onChangeView }: BottomNavProps) {
  const tabs = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'add' as const, label: 'Add Item', icon: PlusCircle },
    { id: 'inventory' as const, label: 'Inventory', icon: PackageSearch },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-[#F0F0F0] pb-[env(safe-area-inset-bottom)] z-50">
      <div className="flex justify-around items-center h-20 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id || (tab.id === 'inventory' && currentView === 'edit');
          return (
            <button
              key={tab.id}
              onClick={() => onChangeView(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full ${
                isActive ? 'text-[#C5A059]' : 'text-gray-300'
              }`}
            >
              <Icon
                className="w-6 h-6"
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[10px] mt-1 uppercase transition-all ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
