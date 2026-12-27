import { useState } from 'react';
import { motion } from 'motion/react';
import {
  User, MapPin, CreditCard, Package, Heart, Clock, Gift, Wallet,
  Bell, LogOut, ChevronRight, Star, TrendingUp, Award
} from 'lucide-react';
import { useApp } from '../App';
import { products } from '../data/mockData';

type Props = {
  navigate: (page: string, productId?: string) => void;
};

export function CustomerDashboard({ navigate }: Props) {
  const { user, logout, wishlist, cart } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { icon: Package, label: 'Total Orders', value: '24', color: 'blue' },
    { icon: Heart, label: 'Wishlist', value: wishlist.length.toString(), color: 'red' },
    { icon: Award, label: 'Loyalty Points', value: '2,450', color: 'amber' },
    { icon: Wallet, label: 'Wallet Balance', value: '₹1,250', color: 'green' },
  ];

  const recentOrders = [
    {
      id: 'ORD001',
      items: 2,
      total: 2598,
      status: 'Delivered',
      date: '2026-05-28',
      image: products[0].image,
    },
    {
      id: 'ORD002',
      items: 1,
      total: 1799,
      status: 'Shipped',
      date: '2026-06-01',
      image: products[1].image,
    },
  ];

  const wishlistProducts = products.filter(p => wishlist.includes(p.id)).slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('landing')} className="text-2xl font-serif">
                KurtaVerse
              </button>
              <span className="text-slate-400">|</span>
              <span className="text-slate-600 dark:text-slate-400">My Account</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button
                onClick={() => navigate('cart')}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white"
              >
                Cart ({cart.length})
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <div className="text-center mb-6">
                <img
                  src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'}
                  alt={user?.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3"
                />
                <h3 className="font-semibold text-lg">{user?.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{user?.email}</p>
              </div>

              <nav className="space-y-1">
                {[
                  { id: 'overview', icon: TrendingUp, label: 'Overview' },
                  { id: 'orders', icon: Package, label: 'Orders' },
                  { id: 'wishlist', icon: Heart, label: 'Wishlist' },
                  { id: 'profile', icon: User, label: 'Profile' },
                  { id: 'addresses', icon: MapPin, label: 'Addresses' },
                  { id: 'payments', icon: CreditCard, label: 'Payments' },
                  { id: 'wallet', icon: Wallet, label: 'Wallet' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </button>
                ))}
                <button
                  onClick={() => {
                    logout();
                    navigate('landing');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="text-2xl font-serif mb-6">Dashboard Overview</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                      >
                        <stat.icon className={`text-${stat.color}-600 mb-2`} size={24} />
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-serif">Recent Orders</h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                    >
                      View All <ChevronRight size={16} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                        <img src={order.image} alt="Order" className="w-20 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <div className="flex justify-between mb-2">
                            <span className="font-semibold">{order.id}</span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs ${
                                order.status === 'Delivered'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}
                            >
                              {order.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-1">{order.items} items</p>
                          <p className="font-semibold">₹{order.total}</p>
                          <p className="text-xs text-slate-500 mt-1">{order.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-serif">Your Wishlist</h3>
                    <button
                      onClick={() => setActiveTab('wishlist')}
                      className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                    >
                      View All <ChevronRight size={16} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {wishlistProducts.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => navigate('product-detail', product.id)}
                        className="cursor-pointer group"
                      >
                        <div className="relative overflow-hidden rounded-xl mb-2">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full aspect-[3/4] object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <h4 className="font-medium text-sm mb-1">{product.name}</h4>
                        <p className="text-sm font-bold">₹{product.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-2xl font-serif mb-6">My Orders</h2>
                <div className="space-y-4">
                  {[...recentOrders, ...recentOrders].map((order, idx) => (
                    <div key={idx} className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{order.id}</h3>
                          <p className="text-sm text-slate-600">{order.date}</p>
                        </div>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-medium ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <img src={order.image} alt="Order" className="w-24 h-32 object-cover rounded-lg" />
                        <div className="flex-1">
                          <p className="text-slate-600 mb-2">{order.items} items</p>
                          <p className="text-2xl font-bold">₹{order.total}</p>
                        </div>
                        <button className="px-6 py-2 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                          Track Order
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-2xl font-serif mb-6">My Wishlist</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {products.filter(p => wishlist.includes(p.id)).map((product) => (
                    <div key={product.id} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-xl mb-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          onClick={() => navigate('product-detail', product.id)}
                          className="w-full aspect-[3/4] object-cover group-hover:scale-110 transition-transform"
                        />
                        <button className="absolute top-3 right-3 p-2 rounded-full bg-white/80">
                          <Heart size={18} className="fill-red-500 text-red-500" />
                        </button>
                      </div>
                      <h3 className="font-semibold mb-1">{product.name}</h3>
                      <p className="text-lg font-bold mb-2">₹{product.price}</p>
                      <button className="w-full py-2 rounded-full bg-blue-600 text-white text-sm">
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-2xl font-serif mb-6">Profile Settings</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full px-4 py-3 rounded-xl glass border focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full px-4 py-3 rounded-xl glass border focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl glass border focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
