import { motion } from 'motion/react';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, Tag } from 'lucide-react';
import { useApp } from '../App';

type Props = {
  navigate: (page: string) => void;
};

export function CartPage({ navigate }: Props) {
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="mx-auto mb-4 text-slate-400" size={64} />
          <h2 className="text-2xl font-serif mb-2">Your cart is empty</h2>
          <p className="text-slate-600 mb-6">Start shopping to add items</p>
          <button
            onClick={() => navigate('products')}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="sticky top-0 z-40 glass-card border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('landing')} className="p-2 rounded-full hover:bg-slate-100">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-serif">Shopping Cart</h1>
              <p className="text-sm text-slate-600">{cart.length} items</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-2xl p-6 flex gap-6"
              >
                <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-lg" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <div className="flex items-center gap-3 mb-3">
                    <button
                      onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="p-1 rounded-lg glass-card"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="p-1 rounded-lg glass-card"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="text-xl font-bold">₹{item.price * item.quantity}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 h-fit rounded-full hover:bg-red-50 text-red-500"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-serif mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Shipping</span>
                  <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                {subtotal < 999 && (
                  <p className="text-sm text-blue-600">Add ₹{999 - subtotal} more for free shipping!</p>
                )}
                <div className="pt-3 border-t">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold">₹{total}</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="flex-1 px-4 py-2 rounded-lg glass border focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                    Apply
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate('checkout')}
                className="w-full py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold"
              >
                Proceed to Checkout
              </motion.button>

              <button
                onClick={() => navigate('products')}
                className="w-full mt-3 py-3 rounded-full border-2 border-blue-600 text-blue-600 font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
