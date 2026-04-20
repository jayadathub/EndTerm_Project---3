import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Settings, 
  Menu, 
  X, 
  Leaf, 
  User,
  Bell
} from 'lucide-react';

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const notifications = [
    { id: 1, text: 'Greek Yogurt will expire tomorrow!', time: '1 day ago', type: 'warning' },
    { id: 2, text: 'Fresh Spinach will expire in 2 days.', time: '2 hours ago', type: 'info' },
    { id: 3, text: 'Leftover Pizza has expired.', time: '2 days ago', type: 'error' },
    { id: 4, text: 'Sliced Bread has expired.', time: '5 days ago', type: 'error' },
  ];



  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Inventory', icon: Package, path: '/inventory' },
    { name: 'Shopping List', icon: ShoppingCart, path: '/shopping-list' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-slate-200 transition-all duration-300 ease-in-out flex flex-col z-30 fixed lg:static h-full`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Leaf className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <span className="text-xl font-bold text-slate-800 tracking-tight">EcoSync</span>
          )}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                location.pathname === item.path
                  ? 'bg-emerald-50 text-emerald-600 shadow-sm shadow-emerald-100'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <item.icon size={22} className={location.pathname === item.path ? 'text-emerald-500' : 'text-slate-400 group-hover:text-slate-600'} />
              {isSidebarOpen && <span className="font-medium">{item.name}</span>}
            </Link>
          ))}
        </nav>


      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-bottom border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex flex-col">
              <h2 className="text-lg font-semibold text-slate-700 hidden md:block">
                Welcome to EcoSync
              </h2>
              <p className="text-xs text-slate-500 hidden lg:block leading-tight">
                Your smart companion for effortless household inventory management.<br/>
                Stay organized and minimize waste with real-time tracking.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all relative ${isNotificationsOpen ? 'bg-slate-100 text-slate-600' : ''}`}
              >
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <div className="p-5 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Notifications</h3>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full uppercase">Last 7 Days</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                        <div className="flex gap-3">
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            notif.type === 'error' ? 'bg-red-500' : 
                            notif.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                          }`}></div>
                          <div>
                            <p className="text-sm text-slate-700 font-medium group-hover:text-emerald-600 transition-colors">{notif.text}</p>
                            <p className="text-[10px] text-slate-400 mt-1 font-bold">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-slate-50 text-center">
                    <button className="text-xs font-bold text-slate-500 hover:text-emerald-600 transition-colors">Mark all as read</button>
                  </div>
                </div>
              )}
            </div>

            <div 
              onClick={() => navigate('/settings')}
              className="h-10 w-10 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-emerald-700 font-bold overflow-hidden cursor-pointer hover:ring-4 ring-emerald-50 transition-all transform active:scale-95"
            >
              <User size={24} />
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="p-6 md:p-8 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
