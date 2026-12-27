import { MapPin, CheckCircle, XCircle, Clock, LogOut } from 'lucide-react';
import { useApp } from '../App';

export function DeliveryDashboard({ navigate }: { navigate: (page: string) => void }) {
  const { logout } = useApp();

  const deliveries = [
    { id: 'DEL001', address: '123 MG Road, Bangalore', status: 'In Transit', time: '10:30 AM' },
    { id: 'DEL002', address: '456 Tech Park, Whitefield', status: 'Delivered', time: '09:15 AM' },
    { id: 'DEL003', address: '789 Brigade Road, Bangalore', status: 'Pending', time: '11:00 AM' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif">Delivery Management</h1>
          <button onClick={() => { logout(); navigate('landing'); }} className="flex items-center gap-2 text-red-600">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Clock, label: 'Pending', value: '8', color: 'amber' },
            { icon: CheckCircle, label: 'Delivered Today', value: '32', color: 'green' },
            { icon: XCircle, label: 'Failed', value: '2', color: 'red' },
          ].map((stat, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6">
              <stat.icon className={`text-${stat.color}-600 mb-2`} size={24} />
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-serif mb-6">Assigned Deliveries</h2>
          <div className="space-y-3">
            {deliveries.map((delivery) => (
              <div key={delivery.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="text-blue-600" size={20} />
                  <div>
                    <h4 className="font-semibold">{delivery.id}</h4>
                    <p className="text-sm text-slate-600">{delivery.address}</p>
                    <p className="text-xs text-slate-500">{delivery.time}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={`px-4 py-2 rounded-full text-sm ${
                    delivery.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    delivery.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {delivery.status}
                  </span>
                  {delivery.status !== 'Delivered' && (
                    <button className="px-4 py-2 rounded-full bg-green-600 text-white">Mark Delivered</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
