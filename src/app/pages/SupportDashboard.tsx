import { MessageSquare, CheckCircle, Clock, AlertCircle, LogOut } from 'lucide-react';
import { useApp } from '../App';

export function SupportDashboard({ navigate }: { navigate: (page: string) => void }) {
  const { logout } = useApp();

  const tickets = [
    { id: 'TKT001', customer: 'Raj Sharma', issue: 'Order not received', status: 'Open', priority: 'High' },
    { id: 'TKT002', customer: 'Priya Patel', issue: 'Size exchange request', status: 'In Progress', priority: 'Medium' },
    { id: 'TKT003', customer: 'Amit Kumar', issue: 'Payment issue', status: 'Resolved', priority: 'Low' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif">Customer Support</h1>
          <button onClick={() => { logout(); navigate('landing'); }} className="flex items-center gap-2 text-red-600">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Clock, label: 'Open Tickets', value: '24', color: 'amber' },
            { icon: MessageSquare, label: 'In Progress', value: '15', color: 'blue' },
            { icon: CheckCircle, label: 'Resolved Today', value: '42', color: 'green' },
          ].map((stat, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6">
              <stat.icon className={`text-${stat.color}-600 mb-2`} size={24} />
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-serif mb-6">Support Tickets</h2>
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold">{ticket.id}</h4>
                    <p className="text-sm text-slate-600">{ticket.customer}</p>
                    <p className="text-sm mt-1">{ticket.issue}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      ticket.priority === 'High' ? 'bg-red-100 text-red-700' :
                      ticket.priority === 'Medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {ticket.priority}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      ticket.status === 'Open' ? 'bg-amber-100 text-amber-700' :
                      ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {ticket.status}
                    </span>
                  </div>
                </div>
                <button className="mt-2 px-4 py-2 rounded-full bg-blue-600 text-white text-sm">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
