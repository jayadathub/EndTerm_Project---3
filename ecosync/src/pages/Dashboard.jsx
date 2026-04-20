import React from 'react';
import { Package, AlertTriangle, Leaf, TrendingDown, Clock, ChevronRight } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      {trend && (
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
          {trend.value}
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

const Dashboard = () => {
  const expiringItems = [
    { name: 'Greek Yogurt', days: 1, category: 'Dairy', expiry: 'Tomorrow' },
    { name: 'Fresh Spinach', days: 2, category: 'Produce', expiry: '22 Apr' },
  ];

  const expiredItems = [
    { name: 'Leftover Pizza', days: -2, category: 'Other', expiry: '2 days ago' },
    { name: 'Sliced Bread', days: -5, category: 'Pantry', expiry: '5 days ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Welcome to EcoSync</h1>
        <p className="text-slate-500 mt-1 leading-relaxed max-w-2xl">
          Your smart companion for effortless household inventory management. <br />
          Stay organized, track expiry dates, and minimize waste with real-time insights.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard 
          title="Total Items" 
          value="6" 
          icon={Package} 
          color="bg-blue-500 shadow-blue-100 shadow-lg"
          trend={{ value: 'Synced', isPositive: true }}
        />
        <StatCard 
          title="Attention Needed" 
          value="4" 
          icon={AlertTriangle} 
          color="bg-amber-500 shadow-amber-100 shadow-lg"
          trend={{ value: '2 Expired', isPositive: false }}
        />

      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Recent Items List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">Expiring Soon</h2>
            <button className="text-emerald-600 text-sm font-bold flex items-center hover:gap-1 transition-all">
              View all <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="space-y-4">
            {expiringItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-amber-50">
                    <Clock className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.name}</h4>
                    <p className="text-xs text-slate-400">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-amber-600">
                    {item.days} day{item.days > 1 ? 's' : ''} left
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">Expires: {item.expiry}</p>
                </div>
              </div>
            ))}
            {expiredItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-red-50/30 border border-red-100 group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-50">
                    <AlertTriangle className="text-red-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.name}</h4>
                    <p className="text-xs text-slate-400">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-red-600">
                    Expired
                  </span>
                  <p className="text-[10px] text-red-400 mt-1 uppercase tracking-wider font-bold">{item.expiry}</p>
                </div>
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
};

export default Dashboard;
