import { TrendingUp, Users, Mail, DollarSign, BarChart, LogOut } from 'lucide-react';
import { useApp } from '../App';

export function MarketingDashboard({ navigate }: { navigate: (page: string) => void }) {
  const { logout } = useApp();

  const campaigns = [
    { name: 'Summer Sale', reach: '50K', clicks: '12K', conversions: '2.3K', status: 'Active' },
    { name: 'Festive Collection', reach: '35K', clicks: '8K', conversions: '1.5K', status: 'Active' },
    { name: 'Wedding Special', reach: '25K', clicks: '6K', conversions: '980', status: 'Scheduled' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="glass-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif">Marketing Dashboard</h1>
          <button onClick={() => { logout(); navigate('landing'); }} className="flex items-center gap-2 text-red-600">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Users, label: 'Total Reach', value: '125K', color: 'blue' },
            { icon: TrendingUp, label: 'Click Rate', value: '8.5%', color: 'green' },
            { icon: DollarSign, label: 'Revenue', value: '₹5.2L', color: 'amber' },
            { icon: Mail, label: 'Email Sent', value: '45K', color: 'purple' },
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
            <h2 className="text-xl font-serif">Active Campaigns</h2>
            <button className="px-4 py-2 rounded-full bg-blue-600 text-white">New Campaign</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Campaign</th>
                  <th className="text-left py-3">Reach</th>
                  <th className="text-left py-3">Clicks</th>
                  <th className="text-left py-3">Conversions</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign, idx) => (
                  <tr key={idx} className="border-b">
                    <td className="py-3 font-medium">{campaign.name}</td>
                    <td className="py-3">{campaign.reach}</td>
                    <td className="py-3">{campaign.clicks}</td>
                    <td className="py-3 font-semibold">{campaign.conversions}</td>
                    <td className="py-3">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        campaign.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {campaign.status}
                      </span>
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
