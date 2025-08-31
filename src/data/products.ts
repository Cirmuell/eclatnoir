import { Product } from '@/types/product';
import slipperImage from '@/assets/slipper-1.jpg';
import perfumeImage from '@/assets/perfume-1.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Rose Gold Elegance Slippers',
    price: 299,
    image: slipperImage,
    category: 'slippers',
    description: 'Luxurious satin slippers with pearl embellishments and pointed toe design. Perfect for special occasions.',
    inStock: true,
    featured: true,
    colors: ['#D4AF37', '#FFC0CB', '#800080'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '2',
    name: 'Midnight Velvet Slippers',
    price: 279,
    image: slipperImage,
    category: 'slippers',
    description: 'Sophisticated velvet slippers with crystal detailing. Comfort meets luxury in this timeless design.',
    inStock: true,
    colors: ['#000000', '#800080', '#2E1A47'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '3',
    name: 'Blush Satin Dreams',
    price: 319,
    image: slipperImage,
    category: 'slippers',
    description: 'Delicate blush satin slippers with bow details. A feminine touch for the modern woman.',
    inStock: true,
    featured: true,
    colors: ['#FFC0CB', '#F8BBD9', '#E6E6FA'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '4',
    name: 'Enchanted Rose Parfum',
    price: 189,
    image: perfumeImage,
    category: 'perfume',
    description: 'A captivating blend of Bulgarian rose, sandalwood, and vanilla. Long-lasting luxury fragrance.',
    inStock: true,
    featured: true,
    scent: 'Rose & Sandalwood'
  },
  {
    id: '5',
    name: 'Mystic Oud Collection',
    price: 259,
    image: perfumeImage,
    category: 'perfume',
    description: 'Exotic oud with hints of amber and bergamot. An unforgettable signature scent.',
    inStock: true,
    scent: 'Oud & Amber'
  },
  {
    id: '6',
    name: 'Citrus Bloom Essence',
    price: 149,
    image: perfumeImage,
    category: 'perfume',
    description: 'Fresh citrus notes with jasmine and white tea. Perfect for daytime elegance.',
    inStock: true,
    scent: 'Citrus & Jasmine'
  },
  {
    id: '7',
    name: 'Golden Hour Slippers',
    price: 349,
    image: slipperImage,
    category: 'slippers',
    description: 'Limited edition metallic gold slippers with intricate beadwork. A statement piece.',
    inStock: false,
    colors: ['#FFD700', '#FFA500'],
    sizes: ['6', '7', '8', '9']
  },
  {
    id: '8',
    name: 'Moonlight Serenade',
    price: 199,
    image: perfumeImage,
    category: 'perfume',
    description: 'Evening fragrance with notes of gardenia, musk, and cedar. Sophisticated and alluring.',
    inStock: true,
    scent: 'Gardenia & Musk'
  }
];