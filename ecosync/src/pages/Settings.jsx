import React from 'react';
import { User, Mail, Shield, Bell, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const Settings = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();



  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your account and preferences.</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 border-4 border-emerald-50">
            <User size={48} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-slate-800">User Profile</h2>
            <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 mt-1">
              <Mail size={16} />
              <span>user@ecosync.com</span>
            </div>
            <span className="inline-block mt-4 px-4 py-1.5 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full border border-emerald-100">
              Free Account
            </span>
          </div>
        </div>

        {/* Settings Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Shield size={24} />
            </div>
            <h3 className="font-bold text-slate-800">Security</h3>
            <p className="text-sm text-slate-500 mt-1">Update your password and security settings.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Bell size={24} />
            </div>
            <h3 className="font-bold text-slate-800">Notifications</h3>
            <p className="text-sm text-slate-500 mt-1">Control how you receive alerts for expiry.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-10 space-y-4">
          <div className="flex items-center justify-center gap-2 text-slate-400 font-medium">
            Made with <Heart size={16} className="text-red-400 fill-red-400" /> by EcoSync Team
          </div>
          <p className="text-xs text-slate-300">Version 1.0.0 (Beta)</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
