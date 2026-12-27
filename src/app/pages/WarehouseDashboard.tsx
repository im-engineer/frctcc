import { Package, CheckCircle, TruckIcon, BarChart, LogOut } from 'lucide-react';
import { useApp } from '../App';

export function WarehouseDashboard({ navigate }: { navigate: (page: string) => void }) {
  const { logout } = useApp();

  const orders = [
    { id: 'ORD001', items: 2, status: 'Ready to Pack', customer: 'Raj Sharma' },
    { id: 'ORD002', items: 1, status: 'Packed', customer: 'Priya Patel' },
    { id: 'ORD003', items: 3, status: 'Dispatched', customer: 'Amit Kumar' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif">Warehouse Operations</h1>
          <button onClick={() => { logout(); navigate('landing'); }} className="flex items-center gap-2 text-red-600">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Package, label: 'Pending Orders', value: '45', color: 'amber' },
            { icon: CheckCircle, label: 'Packed Today', value: '123', color: 'green' },
            { icon: TruckIcon, label: 'Dispatched', value: '98', color: 'blue' },
          ].map((stat, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6">
              <stat.icon className={`text-${stat.color}-600 mb-2`} size={24} />
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-serif mb-6">Pick & Pack List</h2>
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{order.id}</h4>
                  <p className="text-sm text-slate-600">{order.customer}</p>
                  <p className="text-sm">{order.items} items</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-4 py-2 rounded-full text-sm ${
                    order.status === 'Ready to Pack' ? 'bg-amber-100 text-amber-700' :
                    order.status === 'Packed' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {order.status}
                  </span>
                  <button className="px-4 py-2 rounded-full bg-blue-600 text-white">Process</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
