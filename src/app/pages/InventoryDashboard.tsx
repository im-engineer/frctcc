import { useState } from 'react';
import { Package, Plus, Edit, Trash2, AlertTriangle, TrendingDown, LogOut } from 'lucide-react';
import { useApp } from '../App';
import { products } from '../data/mockData';

export function InventoryDashboard({ navigate }: { navigate: (page: string) => void }) {
  const { logout } = useApp();
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif">Inventory Management</h1>
          <button onClick={() => { logout(); navigate('landing'); }} className="flex items-center gap-2 text-red-600">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Package, label: 'Total Products', value: products.length, color: 'blue' },
            { icon: TrendingDown, label: 'Low Stock', value: '12', color: 'amber' },
            { icon: AlertTriangle, label: 'Out of Stock', value: '3', color: 'red' },
          ].map((stat, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6">
              <stat.icon className={`text-${stat.color}-600 mb-2`} size={24} />
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-serif">Product Inventory</h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white">
              <Plus size={18} /> Add Product
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Product</th>
                  <th className="text-left py-3">SKU</th>
                  <th className="text-left py-3">Stock</th>
                  <th className="text-left py-3">Price</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-12 h-16 object-cover rounded" />
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-3">SKU-{product.id}</td>
                    <td className="py-3">
                      <span className={product.stock < 20 ? 'text-red-600 font-semibold' : ''}>{product.stock}</span>
                    </td>
                    <td className="py-3 font-semibold">₹{product.price}</td>
                    <td className="py-3">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        product.stock > 30 ? 'bg-green-100 text-green-700' :
                        product.stock > 10 ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {product.stock > 30 ? 'In Stock' : product.stock > 10 ? 'Low Stock' : 'Critical'}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-blue-50 rounded-lg"><Edit size={16} className="text-blue-600" /></button>
                        <button className="p-2 hover:bg-red-50 rounded-lg"><Trash2 size={16} className="text-red-600" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
