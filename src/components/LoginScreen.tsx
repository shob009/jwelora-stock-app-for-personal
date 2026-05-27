import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  // Simple PIN for demo purposes. In a real app with no backend, this just unlocks local UI.
  const ADMIN_PIN = '1234'; 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      onLogin();
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F7] flex flex-col justify-center items-center px-6">
      <div className="w-full max-w-sm bg-white p-8 rounded-[40px] shadow-2xl border-[8px] border-[#1A1A1A] flex flex-col items-center">
        <div className="w-16 h-16 bg-[#1A1A1A] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
          <Lock className="text-[#C5A059] w-8 h-8" strokeWidth={1.5} />
        </div>
        
        <h1 className="font-serif text-2xl tracking-widest font-semibold mb-2 text-[#1A1A1A] uppercase">Jwelora</h1>
        <p className="text-[10px] text-[#C5A059] uppercase tracking-[0.2em] font-medium mb-8">Wear Your Vibe</p>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="mb-6">
            <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-[0.2em]">
              Admin PIN
            </label>
            <input
              type="password"
              pattern="[0-9]*"
              inputMode="numeric"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              className="w-full text-center text-2xl tracking-[0.5em] px-4 py-3 bg-gray-100 border-none rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all"
              placeholder="••••"
              maxLength={4}
            />
            {error && <p className="text-red-500 text-xs mt-2 text-center">Incorrect PIN. Try 1234.</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-[#1A1A1A] text-white font-semibold py-4 rounded-xl shadow-xl hover:bg-black transition-colors active:scale-[0.98]"
          >
            Access Inventory
          </button>
        </form>
      </div>
      <p className="text-zinc-400 text-xs mt-8">Authorized personnel only</p>
    </div>
  );
}
