import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft, Heart, Star, Truck, Shield, RotateCcw, Share2,
  Minus, Plus, ShoppingBag, ChevronRight
} from 'lucide-react';
import { useApp } from '../App';
import { products } from '../data/mockData';

type Props = {
  productId: string;
  navigate: (page: string, productId?: string) => void;
};

export function ProductDetailPage({ productId, navigate }: Props) {
  const product = products.find(p => p.id === productId);
  const { toggleWishlist, wishlist, addToCart } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'care'>('details');

  if (!product) {
    navigate('landing');
    return null;
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    addToCart({
      id: `${product.id}-${selectedSize}-${selectedColor}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    alert('Added to cart!');
  };

  const relatedProducts = products.filter(p =>
    p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
      <div className="sticky top-0 z-40 glass-card border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('products')}
              className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600"
            >
              <ArrowLeft size={20} />
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-full hover:bg-slate-100">
                <Share2 size={20} />
              </button>
              <button onClick={() => toggleWishlist(product.id)} className="p-2 rounded-full">
                <Heart size={20} className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <motion.div className="glass-card rounded-2xl overflow-hidden mb-4">
              <img src={product.images[selectedImage] || product.image} alt={product.name} className="w-full aspect-square object-cover" />
            </motion.div>
            <div className="grid grid-cols-4 gap-3">
              {(product.images.length > 1 ? product.images : [product.image]).map((img, idx) => (
                <button key={idx} onClick={() => setSelectedImage(idx)} className={`glass-card rounded-lg overflow-hidden ${selectedImage === idx ? 'ring-2 ring-blue-600' : ''}`}>
                  <img src={img} alt={`View ${idx + 1}`} className="w-full aspect-square object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="glass-card rounded-2xl p-6">
              <h1 className="text-3xl font-serif mb-2">{product.name}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < product.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'} />
                  ))}
                </div>
                <span className="text-sm">{product.rating} ({product.reviews} reviews)</span>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold">₹{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-slate-500 line-through">₹{product.originalPrice}</span>
                    <span className="px-3 py-1 rounded-full bg-red-500 text-white text-sm">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="mb-6">{product.description}</p>

              <div className="mb-6">
                <label className="font-semibold block mb-3">Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 ${selectedSize === size ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="font-semibold block mb-3">Select Color</label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg border-2 capitalize ${selectedColor === color ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="font-semibold block mb-3">Quantity</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 rounded-lg glass-card">
                    <Minus size={18} />
                  </button>
                  <span className="w-16 text-center font-semibold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="p-2 rounded-lg glass-card">
                    <Plus size={18} />
                  </button>
                  <span className="text-sm">({product.stock} in stock)</span>
                </div>
              </div>

              <div className="flex gap-3 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold"
                >
                  <ShoppingBag size={20} />
                  Add to Cart
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} className="flex-1 py-4 rounded-full border-2 border-blue-600 text-blue-600 font-semibold">
                  Buy Now
                </motion.button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                {[
                  { icon: Truck, text: 'Free Delivery' },
                  { icon: RotateCcw, text: '7 Days Return' },
                  { icon: Shield, text: 'Secure Payment' },
                ].map((feature, idx) => (
                  <div key={idx} className="text-center">
                    <feature.icon className="mx-auto mb-2 text-blue-600" size={24} />
                    <p className="text-xs">{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-serif mb-6">Similar Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <motion.div key={p.id} whileHover={{ y: -5 }} onClick={() => navigate('product-detail', p.id)} className="glass-card rounded-2xl overflow-hidden cursor-pointer">
                  <img src={p.image} alt={p.name} className="w-full aspect-[3/4] object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">{p.name}</h3>
                    <p className="text-lg font-bold">₹{p.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
