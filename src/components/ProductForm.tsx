import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { resizeImage } from '../utils/image';
import { Camera, Trash2, ArrowLeft, Upload } from 'lucide-react';

interface ProductFormProps {
  product?: Product;
  onSave: (productData: Partial<Product>) => void;
  onDelete?: (id: string) => void;
  onCancel: () => void;
}

export function ProductForm({ product, onSave, onDelete, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || 'Necklaces',
    sku: product?.sku || '',
    material: product?.material || 'Gold',
    stoneType: product?.stoneType || 'None',
    weight: product?.weight || '',
    size: product?.size || '',
    purchasePrice: product?.purchasePrice?.toString() || '',
    sellingPrice: product?.sellingPrice?.toString() || '',
    quantity: product?.quantity?.toString() || '1',
    imageUrl: product?.imageUrl || '',
    notes: product?.notes || '',
  });

  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ['Necklaces', 'Rings', 'Earrings', 'Bracelets', 'Pendants', 'Bangles', 'Sets'];
  const materials = ['Gold', 'Silver', 'Platinum', 'Rose Gold', 'White Gold', 'Diamond', 'Other'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSaving(true);
      const base64Img = await resizeImage(file);
      setFormData(prev => ({ ...prev, imageUrl: base64Img }));
    } catch (error) {
      alert("Error processing image.");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.sellingPrice) {
      alert("Name and Selling Price are required.");
      return;
    }

    onSave({
      ...formData,
      purchasePrice: parseFloat(formData.purchasePrice) || 0,
      sellingPrice: parseFloat(formData.sellingPrice) || 0,
      quantity: parseInt(formData.quantity, 10) || 0,
    });
  };

  return (
    <div className="bg-white min-h-screen pb-24 flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#F9F9F7] border-b border-[#F0F0F0] px-5 flex items-center justify-between h-16">
        <button onClick={onCancel} className="p-2 -ml-2 rounded-full hover:bg-gray-100 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-[#1A1A1A]" />
        </button>
        <h1 className="font-serif text-lg font-semibold text-[#1A1A1A]">
          {product ? 'Edit Item' : 'New Item'}
        </h1>
        <div className="w-10">
          {product && onDelete && (
            <button 
              onClick={() => {
                 if (window.confirm("Are you sure you want to delete this item?")) {
                   onDelete(product.id);
                 }
              }}
              className="p-2 -mr-2 rounded-full text-red-500 hover:bg-red-50 flex items-center justify-center"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6">
        <form id="product-form" onSubmit={handleSubmit} className="space-y-6">
          
          {/* Image Upload */}
          <div className="flex flex-col items-center justify-center">
            <div 
              className="w-32 h-32 rounded-[40px] border-2 border-dashed border-[#E5E5E5] flex flex-col items-center justify-center bg-[#F9F9F7] relative overflow-hidden cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              {formData.imageUrl ? (
                <>
                  <img src={formData.imageUrl} alt="Product" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#1A1A1A]/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Camera className="text-white w-6 h-6" />
                  </div>
                </>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-gray-300 mb-2" />
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Add Photo</span>
                </>
              )}
            </div>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
            />
          </div>

          <div className="space-y-4">
            <div className="grid gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Product Name *</label>
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-white transition-colors"
                placeholder="e.g. Diamond Halo Ring"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">SKU</label>
                <input
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none uppercase focus:bg-white transition-colors"
                  placeholder="JW-0001"
                />
              </div>
              <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none appearance-none focus:bg-white transition-colors"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Material</label>
                <select
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none appearance-none focus:bg-white transition-colors"
                >
                  {materials.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Stone Type</label>
                <input
                  name="stoneType"
                  value={formData.stoneType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-white transition-colors"
                  placeholder="e.g. Ruby, None"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
               <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Weight</label>
                <input
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-white transition-colors"
                  placeholder="e.g. 5g"
                />
              </div>
              <div className="grid gap-1.5 col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Size/Length</label>
                <input
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-white transition-colors"
                  placeholder="e.g. 6, 18 inch"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#F0F0F0] mt-2">
              <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Purchase $</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-400">$</span>
                  <input
                    type="number"
                    step="0.01"
                    name="purchasePrice"
                    value={formData.purchasePrice}
                    onChange={handleChange}
                    className="w-full pl-8 pr-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-white transition-colors"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div className="grid gap-1.5">
                <label className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-[0.2em]">Selling $ *</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-[#C5A059]">$</span>
                  <input
                    required
                    type="number"
                    step="0.01"
                    name="sellingPrice"
                    value={formData.sellingPrice}
                    onChange={handleChange}
                    className="w-full pl-8 pr-4 py-3 bg-[#C5A059]/5 border border-[#C5A059]/20 rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-amber-50 transition-colors"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-1.5">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Initial Stock Qty</label>
               <input
                 type="number"
                 name="quantity"
                 min="0"
                 value={formData.quantity}
                 onChange={handleChange}
                 className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none focus:bg-white transition-colors"
               />
            </div>

             <div className="grid gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-[#F9F9F7] border border-[#F0F0F0] rounded-xl focus:ring-1 focus:ring-[#C5A059] focus:outline-none resize-none focus:bg-white transition-colors"
                placeholder="Any special details..."
              />
            </div>

          </div>
        </form>
      </div>

      {/* Fixed Bottom Button Area */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-[#F0F0F0] z-40 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
         <button
            type="submit"
            form="product-form"
            disabled={saving}
            className={`w-full py-4 rounded-xl shadow-xl font-semibold text-base transition-colors active:scale-[0.98] ${
              saving ? 'bg-gray-300 text-white' : 'bg-[#C5A059] text-white hover:bg-[#a38243]'
            }`}
          >
            {saving ? 'Processing...' : (product ? 'Save Changes' : 'Add to Inventory')}
         </button>
      </div>
    </div>
  );
}
