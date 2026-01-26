import { Product } from '@/types/product';
import noirEternelImg from '@/assets/perfume-noir-eternel.jpg';
import veloursDoréImg from '@/assets/perfume-velours-dore.jpg';
import jardinSecretImg from '@/assets/perfume-jardin-secret.jpg';
import oudImperialImg from '@/assets/perfume-oud-imperial.jpg';
import lumiereBlancheImg from '@/assets/perfume-lumiere-blanche.jpg';
import boisPrecieuxImg from '@/assets/perfume-bois-precieux.jpg';
import roseAbsolueImg from '@/assets/perfume-rose-absolue.jpg';
import minuitParisImg from '@/assets/perfume-minuit-paris.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Noir Éternel',
    price: 395,
    image: noirEternelImg,
    category: 'perfume',
    description: 'A mysterious journey through ancient forests and midnight gardens. Captivating darkness meets eternal elegance.',
    inStock: true,
    featured: true,
    scent: 'Oriental Woody',
    notes: {
      top: ['Black Pepper', 'Bergamot', 'Cardamom'],
      heart: ['Oud', 'Rose Absolute', 'Saffron'],
      base: ['Amber', 'Sandalwood', 'Musk']
    },
    size: '100ml',
    intensity: 'Very Intense'
  },
  {
    id: '2',
    name: 'Velours Doré',
    price: 450,
    image: veloursDoréImg,
    category: 'perfume',
    description: 'Liquid gold captured in a bottle. Rich, opulent, and unforgettable—for those who command attention.',
    inStock: true,
    featured: true,
    scent: 'Amber Floral',
    notes: {
      top: ['Honey', 'Orange Blossom', 'Neroli'],
      heart: ['Tuberose', 'Jasmine Sambac', 'Ylang Ylang'],
      base: ['Golden Amber', 'Benzoin', 'Vanilla Absolute']
    },
    size: '100ml',
    intensity: 'Intense'
  },
  {
    id: '3',
    name: 'Jardin Secret',
    price: 325,
    image: jardinSecretImg,
    category: 'perfume',
    description: 'Whispers of a hidden garden at dawn. Fresh, romantic, and utterly enchanting.',
    inStock: true,
    scent: 'Green Floral',
    notes: {
      top: ['Green Tea', 'Galbanum', 'Pink Pepper'],
      heart: ['Peony', 'Lily of the Valley', 'Violet Leaf'],
      base: ['White Cedar', 'Moss', 'Vetiver']
    },
    size: '75ml',
    intensity: 'Moderate'
  },
  {
    id: '4',
    name: 'Oud Impérial',
    price: 595,
    image: oudImperialImg,
    category: 'collection',
    description: 'The crown jewel of our collection. Rare oud from the heart of Assam, aged to perfection.',
    inStock: true,
    featured: true,
    scent: 'Oud',
    notes: {
      top: ['Royal Oud', 'Saffron', 'Rose de Mai'],
      heart: ['Agarwood', 'Incense', 'Cypriol'],
      base: ['Leather', 'Ambergris', 'Sandalwood']
    },
    size: '50ml',
    intensity: 'Very Intense'
  },
  {
    id: '5',
    name: 'Lumière Blanche',
    price: 285,
    image: lumiereBlancheImg,
    category: 'perfume',
    description: 'Pure white light in fragrance form. Clean, luminous, and timelessly sophisticated.',
    inStock: true,
    scent: 'Fresh Musky',
    notes: {
      top: ['White Iris', 'Aldehydes', 'Bergamot'],
      heart: ['White Rose', 'Orris Butter', 'Heliotrope'],
      base: ['White Musk', 'Cashmeran', 'Ambrette']
    },
    size: '100ml',
    intensity: 'Light'
  },
  {
    id: '6',
    name: 'Bois Précieux',
    price: 425,
    image: boisPrecieuxImg,
    category: 'collection',
    description: 'A symphony of the world\'s most precious woods. Masculine elegance redefined.',
    inStock: true,
    scent: 'Woody Aromatic',
    notes: {
      top: ['Juniper', 'Elemi', 'Lavender'],
      heart: ['Cedarwood', 'Patchouli', 'Guaiac Wood'],
      base: ['Ebony', 'Tonka Bean', 'Labdanum']
    },
    size: '100ml',
    intensity: 'Intense'
  },
  {
    id: '7',
    name: 'Rose Absolue',
    price: 375,
    image: roseAbsolueImg,
    category: 'perfume',
    description: 'Ten thousand roses distilled into one extraordinary essence. Pure, bold, iconic.',
    inStock: false,
    scent: 'Rose',
    notes: {
      top: ['Turkish Rose', 'Damask Rose', 'Lychee'],
      heart: ['Rose Absolute', 'Peony', 'Raspberry'],
      base: ['Rose Honey', 'Musk', 'Cedarwood']
    },
    size: '75ml',
    intensity: 'Moderate'
  },
  {
    id: '8',
    name: 'Minuit à Paris',
    price: 465,
    image: minuitParisImg,
    category: 'collection',
    description: 'The essence of Parisian nights. Mysterious, seductive, and impossibly chic.',
    inStock: true,
    featured: true,
    scent: 'Oriental Spicy',
    notes: {
      top: ['Black Currant', 'Cognac', 'Pink Pepper'],
      heart: ['Turkish Rose', 'Geranium', 'Cinnamon'],
      base: ['Patchouli', 'Vanilla', 'Labdanum']
    },
    size: '100ml',
    intensity: 'Intense'
  }
];
