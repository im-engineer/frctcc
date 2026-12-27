import { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp, Users, Package, DollarSign, ShoppingCart, BarChart3,
  Settings, LogOut, Bell, Search
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useApp } from '../App';

type Props = {
  navigate: (page: string) => void;
};

export function AdminDashboard({ navigate }: Props) {
  const { user, logout } = useApp();
  const [activeTab, setActiveTab] = useState('analytics');

  const stats = [
    { icon: DollarSign, label: 'Total Revenue', value: '₹12.5L', change: '+12.5%', color: 'green' },
    { icon: ShoppingCart, label: 'Total Orders', value: '1,234', change: '+8.2%', color: 'blue' },
    { icon: Users, label: 'Total Customers', value: '5,678', change: '+15.3%', color: 'purple' },
    { icon: Package, label: 'Products', value: '234', change: '+5', color: 'amber' },
  ];

  const salesData = [
    { month: 'Jan', sales: 45000, orders: 120 },
    { month: 'Feb', sales: 52000, orders: 145 },
    { month: 'Mar', sales: 48000, orders: 132 },
    { month: 'Apr', sales: 61000, orders: 168 },
    { month: 'May', sales: 75000, orders: 195 },
    { month: 'Jun', sales: 89000, orders: 234 },
  ];

  const categoryData = [
    { name: 'Men', value: 45, color: '#3B82F6' },
    { name: 'Women', value: 35, color: '#8B5CF6' },
    { name: 'Designer', value: 15, color: '#F59E0B' },
    { name: 'Festive', value: 5, color: '#10B981' },
  ];

  const recentOrders = [
    { id: 'ORD1234', customer: 'Raj Sharma', amount: 2599, status: 'Delivered', date: '2026-06-03' },
    { id: 'ORD1235', customer: 'Priya Patel', amount: 1799, status: 'Shipped', date: '2026-06-03' },
    { id: 'ORD1236', customer: 'Amit Kumar', amount: 3299, status: 'Processing', date: '2026-06-04' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-serif">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 rounded-full glass border focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-2">
                <img
                  src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'}
                  alt={user?.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="hidden md:block text-sm font-medium">{user?.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-4 sticky top-24">
              <nav className="space-y-1">
                {[
                  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
                  { id: 'orders', icon: ShoppingCart, label: 'Orders' },
                  { id: 'products', icon: Package, label: 'Products' },
                  { id: 'customers', icon: Users, label: 'Customers' },
                  { id: 'settings', icon: Settings, label: 'Settings' },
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
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass-card rounded-2xl p-6"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`p-2 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                          <stat.icon className={`text-${stat.color}-600`} size={20} />
                        </div>
                        <span className={`text-sm font-medium text-${stat.color}-600`}>
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Charts */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-4">Sales Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-4">Category Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry) => `${entry.name}: ${entry.value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                          <th className="text-left py-3">Order ID</th>
                          <th className="text-left py-3">Customer</th>
                          <th className="text-left py-3">Amount</th>
                          <th className="text-left py-3">Status</th>
                          <th className="text-left py-3">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b border-slate-100 dark:border-slate-800">
                            <td className="py-3 font-medium">{order.id}</td>
                            <td className="py-3">{order.customer}</td>
                            <td className="py-3 font-semibold">₹{order.amount}</td>
                            <td className="py-3">
                              <span
                                className={`px-3 py-1 rounded-full text-xs ${
                                  order.status === 'Delivered'
                                    ? 'bg-green-100 text-green-700'
                                    : order.status === 'Shipped'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-amber-100 text-amber-700'
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td className="py-3 text-slate-600">{order.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-2xl font-serif mb-6">Order Management</h2>
                <div className="space-y-3">
                  {[...recentOrders, ...recentOrders, ...recentOrders].map((order, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{order.id}</h4>
                        <p className="text-sm text-slate-600">{order.customer}</p>
                        <p className="text-sm text-slate-500">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">₹{order.amount}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
