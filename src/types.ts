export interface Product {
  id: string;
  name: string;
  category: string;
  sku: string;
  material: string;
  stoneType: string;
  weight: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  imageUrl: string;
  notes: string;
  soldCount: number;
  createdAt: number;
  updatedAt: number;
}

export type ViewState = 'dashboard' | 'inventory' | 'add' | 'edit';
