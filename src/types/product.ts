export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'perfume' | 'collection';
  description: string;
  inStock: boolean;
  featured?: boolean;
  scent?: string;
  notes?: {
    top: string[];
    heart: string[];
    base: string[];
  };
  size?: string;
  intensity?: 'Light' | 'Moderate' | 'Intense' | 'Very Intense';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}