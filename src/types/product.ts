export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'slippers' | 'perfume';
  description: string;
  inStock: boolean;
  featured?: boolean;
  colors?: string[];
  sizes?: string[];
  scent?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}