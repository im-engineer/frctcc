export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  gender: 'men' | 'women' | 'unisex';
  sizes: string[];
  colors: string[];
  fabric: string;
  pattern: string;
  sleeveType: string;
  occasion: string[];
  description: string;
  stock: number;
  rating: number;
  reviews: number;
  isTrending?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Green Cotton Kurta',
    price: 1299,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1727835523545-70ee992b5763?w=600',
    images: [
      'https://images.unsplash.com/photo-1727835523545-70ee992b5763?w=600',
      'https://images.unsplash.com/photo-1701365676249-9d7ab5022dec?w=600',
    ],
    category: 'Casual',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Green', 'Blue', 'Maroon'],
    fabric: 'Premium Cotton',
    pattern: 'Solid',
    sleeveType: 'Full Sleeve',
    occasion: ['Casual', 'Office'],
    description: 'Premium quality cotton kurta with elegant design, perfect for daily wear and office settings.',
    stock: 45,
    rating: 4.5,
    reviews: 234,
    isTrending: true,
    isNew: true,
  },
  {
    id: '2',
    name: 'Golden Yellow Festive Kurta',
    price: 1799,
    originalPrice: 3299,
    image: 'https://images.unsplash.com/photo-1701365676249-9d7ab5022dec?w=600',
    images: [
      'https://images.unsplash.com/photo-1701365676249-9d7ab5022dec?w=600',
      'https://images.unsplash.com/photo-1682827815671-9dcf46de5acd?w=600',
    ],
    category: 'Festive',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow', 'Orange', 'Red'],
    fabric: 'Silk Blend',
    pattern: 'Embroidered',
    sleeveType: 'Full Sleeve',
    occasion: ['Festive', 'Wedding'],
    description: 'Vibrant festive kurta with intricate embroidery work, ideal for celebrations and special occasions.',
    stock: 28,
    rating: 4.7,
    reviews: 189,
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Elegant Red Kurta Pajama Set',
    price: 2199,
    originalPrice: 4499,
    image: 'https://images.unsplash.com/photo-1628250521470-28c1fc54616c?w=600',
    images: [
      'https://images.unsplash.com/photo-1628250521470-28c1fc54616c?w=600',
    ],
    category: 'Ethnic',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red', 'Maroon', 'Wine'],
    fabric: 'Cotton Silk',
    pattern: 'Solid',
    sleeveType: 'Full Sleeve',
    occasion: ['Wedding', 'Festive'],
    description: 'Traditional kurta pajama set with modern fit, perfect for weddings and festive gatherings.',
    stock: 32,
    rating: 4.6,
    reviews: 156,
  },
  {
    id: '4',
    name: 'Traditional Couple Kurta Set',
    price: 3999,
    originalPrice: 7999,
    image: 'https://images.unsplash.com/photo-1720105761851-fa63513a1941?w=600',
    images: [
      'https://images.unsplash.com/photo-1720105761851-fa63513a1941?w=600',
    ],
    category: 'Designer',
    gender: 'unisex',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Multi', 'Red', 'Blue'],
    fabric: 'Premium Silk',
    pattern: 'Embroidered',
    sleeveType: 'Full Sleeve',
    occasion: ['Wedding', 'Festive'],
    description: 'Premium designer couple kurta set with matching designs, perfect for weddings.',
    stock: 15,
    rating: 4.9,
    reviews: 87,
    isBestSeller: true,
    isTrending: true,
  },
  {
    id: '5',
    name: 'Casual Blue Denim Kurta',
    price: 999,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1680506737757-9797a7e34cbb?w=600',
    images: [
      'https://images.unsplash.com/photo-1680506737757-9797a7e34cbb?w=600',
    ],
    category: 'Casual',
    gender: 'unisex',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Black', 'Grey'],
    fabric: 'Denim',
    pattern: 'Solid',
    sleeveType: '3/4 Sleeve',
    occasion: ['Casual', 'Office'],
    description: 'Modern denim kurta with contemporary cut, ideal for casual outings.',
    stock: 67,
    rating: 4.3,
    reviews: 298,
    isNew: true,
  },
  {
    id: '6',
    name: 'Purple Ethnic Kurta',
    price: 1599,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1628250520426-14966d958157?w=600',
    images: [
      'https://images.unsplash.com/photo-1628250520426-14966d958157?w=600',
    ],
    category: 'Ethnic',
    gender: 'men',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Purple', 'Violet', 'Indigo'],
    fabric: 'Pure Cotton',
    pattern: 'Solid',
    sleeveType: 'Full Sleeve',
    occasion: ['Festive', 'Casual'],
    description: 'Classic ethnic kurta in vibrant purple, comfortable for all-day wear.',
    stock: 41,
    rating: 4.4,
    reviews: 167,
  },
  {
    id: '7',
    name: 'Mint Green Designer Kurta',
    price: 1899,
    originalPrice: 3499,
    image: 'https://images.unsplash.com/photo-1634410251313-b65c51944ab3?w=600',
    images: [
      'https://images.unsplash.com/photo-1634410251313-b65c51944ab3?w=600',
    ],
    category: 'Designer',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Mint Green', 'Pastel Blue', 'Cream'],
    fabric: 'Linen Blend',
    pattern: 'Printed',
    sleeveType: 'Full Sleeve',
    occasion: ['Wedding', 'Festive'],
    description: 'Designer kurta with modern print and premium finish.',
    stock: 23,
    rating: 4.8,
    reviews: 112,
    isTrending: true,
  },
  {
    id: '8',
    name: 'Traditional Beige Kurta',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1779903598092-0ebe4b84cd77?w=600',
    images: [
      'https://images.unsplash.com/photo-1779903598092-0ebe4b84cd77?w=600',
    ],
    category: 'Ethnic',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Beige', 'Cream', 'Off White'],
    fabric: 'Cotton Khadi',
    pattern: 'Solid',
    sleeveType: 'Full Sleeve',
    occasion: ['Casual', 'Office', 'Festive'],
    description: 'Timeless beige kurta in comfortable khadi fabric.',
    stock: 55,
    rating: 4.5,
    reviews: 203,
    isBestSeller: true,
  },
];

export type Order = {
  id: string;
  customerId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  deliveryAddress: string;
  orderDate: string;
  deliveryDate?: string;
};

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
};

export const testimonials = [
  {
    id: '1',
    name: 'Raj Sharma',
    rating: 5,
    comment: 'Excellent quality kurtas! The fabric is premium and the fit is perfect. Highly recommended!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Raj',
    date: '2026-05-15',
  },
  {
    id: '2',
    name: 'Priya Patel',
    rating: 5,
    comment: 'Love the designer collection! Got compliments at every wedding function. Worth every penny!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    date: '2026-05-10',
  },
  {
    id: '3',
    name: 'Amit Kumar',
    rating: 4,
    comment: 'Great collection at affordable prices. Fast delivery and excellent customer service.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
    date: '2026-04-28',
  },
];

export const categories = [
  { id: 'men', name: "Men's Collection", icon: '👔' },
  { id: 'women', name: "Women's Collection", icon: '👗' },
  { id: 'casual', name: 'Casual Wear', icon: '🎽' },
  { id: 'festive', name: 'Festive Collection', icon: '🎊' },
  { id: 'wedding', name: 'Wedding Special', icon: '💍' },
  { id: 'designer', name: 'Designer Line', icon: '✨' },
  { id: 'office', name: 'Office Wear', icon: '💼' },
  { id: 'trending', name: 'Trending Now', icon: '🔥' },
];
